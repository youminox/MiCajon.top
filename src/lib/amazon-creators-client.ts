"use client";

import { AMAZON_TAG_ES, type AmazonRegion } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const MEMORY_CACHE_TTL_MS = 10 * 60 * 1000;
const MAX_ASINS_PER_CALL = 10;
const MAX_SEARCHES_PER_CALL = 6;
const ASIN_RE = /^[A-Z0-9]{10}$/;

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at?: string;
}

export interface AmazonVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleResult {
  live: boolean;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonVariation[];
  reason?: string;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const itemCache = new Map<string, CacheEntry<AmazonLiveItem | null>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveItem[]>>();
const variationCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonVariation[] }>
>();
const inFlightRequests = new Map<string, Promise<unknown>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): T | undefined {
  const entry = map.get(key);
  if (!entry) return undefined;
  if (Date.now() > entry.expiresAt) {
    map.delete(key);
    return undefined;
  }
  return entry.value;
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T): void {
  map.set(key, { value, expiresAt: Date.now() + MEMORY_CACHE_TTL_MS });
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

function normalizeQueryKey(q: string): string {
  return q.trim().toLowerCase();
}

async function postAmazonEndpoint<T>(
  cacheKey: string,
  payload: Record<string, unknown>
): Promise<T | null> {
  const existing = inFlightRequests.get(cacheKey) as Promise<T | null> | undefined;
  if (existing) return existing;

  const promise = (async () => {
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) return null;
      return (await res.json()) as T;
    } catch {
      return null;
    } finally {
      inFlightRequests.delete(cacheKey);
    }
  })();

  inFlightRequests.set(cacheKey, promise);
  return promise;
}

export async function fetchAmazonBundle(params: {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  country?: AmazonRegion;
}): Promise<AmazonBundleResult> {
  const country = params.country || "ES";
  if (country !== "ES") {
    return {
      live: false,
      items: {},
      searches: {},
      dimensions: [],
      variations: [],
    };
  }

  const cleanAsins = Array.from(
    new Set(
      (params.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );

  const cleanQueries = Array.from(
    new Set(
      (params.searchQueries || [])
        .map((q) => String(q || "").trim())
        .filter(Boolean)
    )
  );

  const cleanVariationAsin =
    params.variationAsin && ASIN_RE.test(params.variationAsin.trim().toUpperCase())
      ? params.variationAsin.trim().toUpperCase()
      : "";

  const items: Record<string, AmazonLiveItem> = {};
  const searches: Record<string, AmazonLiveItem[]> = {};
  let dimensions: string[] = [];
  let variations: AmazonVariation[] = [];
  let reason: string | undefined;

  const missingAsins: string[] = [];
  for (const asin of cleanAsins) {
    const cached = getCached(itemCache, `${country}:${asin}`);
    if (cached !== undefined) {
      if (cached) items[asin] = cached;
    } else {
      missingAsins.push(asin);
    }
  }

  const missingQueries: string[] = [];
  for (const q of cleanQueries) {
    const cached = getCached(searchCache, `${country}:${normalizeQueryKey(q)}`);
    if (cached !== undefined) {
      searches[q] = cached;
    } else {
      missingQueries.push(q);
    }
  }

  let needVariationAsin = "";
  if (cleanVariationAsin) {
    const cachedVar = getCached(variationCache, `${country}:${cleanVariationAsin}`);
    if (cachedVar !== undefined) {
      dimensions = cachedVar.dimensions;
      variations = cachedVar.variations;
    } else {
      needVariationAsin = cleanVariationAsin;
    }
  }

  const asinChunks = chunkArray(missingAsins, MAX_ASINS_PER_CALL);
  const queryChunks = chunkArray(missingQueries, MAX_SEARCHES_PER_CALL);
  const batchCount = Math.max(
    asinChunks.length,
    queryChunks.length,
    needVariationAsin ? 1 : 0
  );

  if (batchCount > 0) {
    const batchPromises = Array.from({ length: batchCount }, (_, idx) => {
      const batchAsins = asinChunks[idx] || [];
      const batchQueries = queryChunks[idx] || [];
      const batchVarAsin = idx === 0 ? needVariationAsin : "";

      const payload: Record<string, unknown> = {
        action: "bundle",
        country: "ES",
        partner_tag: AMAZON_TAG_ES,
      };
      if (batchAsins.length > 0) payload.asins = batchAsins;
      if (batchQueries.length > 0) payload.search_queries = batchQueries;
      if (batchVarAsin) payload.variation_asin = batchVarAsin;

      const key = `bundle:${JSON.stringify(payload)}`;
      return postAmazonEndpoint<{
        ok?: boolean;
        live?: boolean;
        reason?: string;
        items?: Record<string, AmazonLiveItem>;
        searches?: Record<string, AmazonLiveItem[]>;
        dimensions?: string[];
        variations?: AmazonVariation[];
      }>(key, payload).then((data) => ({
        data,
        batchAsins,
        batchQueries,
        batchVarAsin,
      }));
    });

    const settled = await Promise.all(batchPromises);
    for (const { data, batchAsins, batchQueries, batchVarAsin } of settled) {
      if (!data?.ok) continue;
      if (!reason && data.reason) reason = data.reason;

      const resItems = data.items || {};
      for (const asin of batchAsins) {
        const found = resItems[asin] || null;
        setCached(itemCache, `${country}:${asin}`, found);
        if (found) items[asin] = found;
      }

      const resSearches = data.searches || {};
      for (const q of batchQueries) {
        const foundList = Array.isArray(resSearches[q]) ? resSearches[q] : [];
        setCached(searchCache, `${country}:${normalizeQueryKey(q)}`, foundList);
        searches[q] = foundList;
        for (const it of foundList) {
          if (it?.asin) {
            setCached(itemCache, `${country}:${it.asin}`, it);
          }
        }
      }

      if (batchVarAsin) {
        const dims = Array.isArray(data.dimensions) ? data.dimensions : [];
        const vars = Array.isArray(data.variations) ? data.variations : [];
        setCached(variationCache, `${country}:${batchVarAsin}`, {
          dimensions: dims,
          variations: vars,
        });
        dimensions = dims;
        variations = vars;
      }
    }
  }

  const hasLive =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((list) => list.length > 0) ||
    variations.length > 0;

  return {
    live: hasLive,
    items,
    searches,
    dimensions,
    variations,
    reason: hasLive ? undefined : reason,
  };
}

export async function fetchAmazonVariations(
  asin: string,
  country: AmazonRegion = "ES"
): Promise<{ dimensions: string[]; variations: AmazonVariation[] }> {
  const cleanAsin = String(asin || "").trim().toUpperCase();
  if (country !== "ES" || !ASIN_RE.test(cleanAsin)) {
    return { dimensions: [], variations: [] };
  }

  const cacheKey = `${country}:${cleanAsin}`;
  const cached = getCached(variationCache, cacheKey);
  if (cached !== undefined) return cached;

  const payload = {
    action: "variations",
    country: "ES",
    partner_tag: AMAZON_TAG_ES,
    asin: cleanAsin,
  };

  const data = await postAmazonEndpoint<{
    ok?: boolean;
    dimensions?: string[];
    variations?: AmazonVariation[];
  }>(`variations:${cacheKey}`, payload);

  const result = {
    dimensions: Array.isArray(data?.dimensions) ? data.dimensions : [],
    variations: Array.isArray(data?.variations) ? data.variations : [],
  };
  setCached(variationCache, cacheKey, result);
  return result;
}

export async function fetchAmazonSearch(
  keywords: string,
  limit = 3,
  country: AmazonRegion = "ES"
): Promise<AmazonLiveItem[]> {
  const clean = String(keywords || "").trim();
  if (country !== "ES" || !clean) return [];

  const cacheKey = `${country}:${normalizeQueryKey(clean)}`;
  const cached = getCached(searchCache, cacheKey);
  if (cached !== undefined) return cached.slice(0, limit);

  const payload = {
    action: "search",
    country: "ES",
    partner_tag: AMAZON_TAG_ES,
    keywords: clean,
    limit,
  };

  const data = await postAmazonEndpoint<{
    ok?: boolean;
    results?: AmazonLiveItem[];
  }>(`search:${cacheKey}:${limit}`, payload);

  const results = Array.isArray(data?.results) ? data.results : [];
  setCached(searchCache, cacheKey, results);
  return results.slice(0, limit);
}

export function resolveLiveProductFromBundle(
  bundle: AmazonBundleResult | null,
  input: { asinES?: string; queryES: string }
): { primary: AmazonLiveItem | null; alternatives: AmazonLiveItem[] } {
  if (!bundle || !bundle.live) {
    return { primary: null, alternatives: [] };
  }

  const asinKey = input.asinES?.trim().toUpperCase();
  const byAsin = asinKey ? bundle.items[asinKey] || null : null;
  const searchList = bundle.searches[input.queryES] || [];

  if (byAsin) {
    const alternatives = searchList.filter(
      (it) => it.asin !== byAsin.asin && it.in_stock
    );
    return { primary: byAsin, alternatives };
  }

  if (searchList.length > 0) {
    const inStockIdx = searchList.findIndex((it) => it.in_stock);
    const primary = inStockIdx >= 0 ? searchList[inStockIdx] : searchList[0];
    const alternatives = searchList.filter(
      (it) => it.asin !== primary.asin && it.in_stock
    );
    return { primary, alternatives };
  }

  return { primary: null, alternatives: [] };
}

export function formatAmazonFetchedAt(iso?: string | null): string | null {
  if (!iso) return null;
  try {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return null;
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  } catch {
    return null;
  }
}
