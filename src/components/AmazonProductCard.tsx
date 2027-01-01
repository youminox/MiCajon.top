"use client";

import { useEffect, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  setUserAmazonRegion,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  fetchAmazonSearch,
  fetchAmazonVariations,
  formatAmazonFetchedAt,
  resolveLiveProductFromBundle,
  type AmazonLiveItem,
  type AmazonVariation,
} from "@/lib/amazon-creators-client";
import type { ArticleProduct } from "@/lib/types";

interface AmazonProductCardProps {
  product: ArticleProduct;
  index?: number;
  liveItem?: AmazonLiveItem | null;
  liveAlternatives?: AmazonLiveItem[];
  initialVariations?: AmazonVariation[];
  managedExternally?: boolean;
  regionOverride?: AmazonRegion;
}

export default function AmazonProductCard({
  product,
  index,
  liveItem: externalLiveItem = null,
  liveAlternatives: externalAlternatives = [],
  initialVariations = [],
  managedExternally = false,
  regionOverride,
}: AmazonProductCardProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonRegion>("ES");
  const [selfLiveItem, setSelfLiveItem] = useState<AmazonLiveItem | null>(null);
  const [selfAlternatives, setSelfAlternatives] = useState<AmazonLiveItem[]>([]);
  const [variations, setVariations] = useState<AmazonVariation[]>(initialVariations);
  const [selectedVarAsin, setSelectedVarAsin] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const region = regionOverride || detectedRegion;
  const liveItem = managedExternally ? externalLiveItem : selfLiveItem;
  const alternatives =
    managedExternally && externalAlternatives.length > 0
      ? externalAlternatives
      : selfAlternatives;

  useEffect(() => {
    if (regionOverride) return;
    setDetectedRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setDetectedRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, [regionOverride]);

  // Standalone self-fetch if rendered outside AmazonLiveComparisonBlock
  useEffect(() => {
    if (managedExternally || region !== "ES") return;
    let active = true;
    fetchAmazonBundle({
      asins: product.asinES ? [product.asinES] : undefined,
      searchQueries: [product.queryES],
      variationAsin: product.asinES,
      country: "ES",
    }).then((bundle) => {
      if (!active) return;
      const resolved = resolveLiveProductFromBundle(bundle, {
        asinES: product.asinES,
        queryES: product.queryES,
      });
      setSelfLiveItem(resolved.primary);
      setSelfAlternatives(resolved.alternatives);
      if (bundle.variations.length > 1) {
        setVariations(bundle.variations);
      }
    });
    return () => {
      active = false;
    };
  }, [managedExternally, region, product.asinES, product.queryES]);

  // Sync external initialVariations
  useEffect(() => {
    if (initialVariations.length > 0) {
      setVariations(initialVariations);
    }
  }, [initialVariations]);

  // Load interactive variations when in ES live mode and we have an ASIN
  const resolvedAsin = region === "ES" ? liveItem?.asin || product.asinES || "" : "";
  useEffect(() => {
    if (region !== "ES" || !resolvedAsin || variations.length > 1) return;
    let active = true;
    fetchAmazonVariations(resolvedAsin, "ES").then((res) => {
      if (!active) return;
      if (res.variations.length > 1) {
        setVariations(res.variations);
      }
    });
    return () => {
      active = false;
    };
  }, [region, resolvedAsin, variations.length]);

  // If primary item is out of stock in ES and we don't yet have alternatives, fetch them via SearchItems
  const isPrimaryOutOfStock = region === "ES" && Boolean(liveItem?.is_out_of_stock);
  useEffect(() => {
    if (!isPrimaryOutOfStock || alternatives.length > 0) return;
    let active = true;
    fetchAmazonSearch(product.queryES, 4, "ES").then((results) => {
      if (!active) return;
      const inStockAlts = results
        .filter((it) => it.in_stock && it.asin !== liveItem?.asin)
        .slice(0, 3);
      if (inStockAlts.length > 0) {
        setSelfAlternatives(inStockAlts);
      }
    });
    return () => {
      active = false;
    };
  }, [isPrimaryOutOfStock, alternatives.length, product.queryES, liveItem?.asin]);

  const selectedVariation =
    region === "ES" && selectedVarAsin
      ? variations.find((v) => v.asin === selectedVarAsin) || null
      : null;

  const isLiveES = region === "ES" && Boolean(liveItem || selectedVariation);
  const activeImage = isLiveES
    ? selectedVariation?.image_url ||
      liveItem?.image_large_url ||
      liveItem?.image_medium_url ||
      null
    : null;
  const activePriceDisplay = isLiveES
    ? selectedVariation?.price_display ?? liveItem?.price_display ?? null
    : null;
  const activeListPriceDisplay = isLiveES
    ? selectedVariation?.list_price_display ?? liveItem?.list_price_display ?? null
    : null;
  const activeSavingsPct = isLiveES
    ? selectedVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const activeInStock = isLiveES
    ? selectedVariation
      ? selectedVariation.in_stock
      : Boolean(liveItem?.in_stock)
    : false;
  const activeIsOutOfStock = isLiveES
    ? selectedVariation
      ? selectedVariation.is_out_of_stock
      : Boolean(liveItem?.is_out_of_stock)
    : false;
  const activeUrl = isLiveES
    ? selectedVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;
  const fetchedAtLabel = isLiveES ? formatAmazonFetchedAt(liveItem?.fetched_at) : null;

  // Reset image error state if URL changes
  useEffect(() => {
    setImgFailed(false);
  }, [activeImage]);

  const showLivePrice = isLiveES && Boolean(activePriceDisplay) && !activeIsOutOfStock;

  return (
    <article className="group relative overflow-hidden rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#c8101a]/35 hover:shadow-lg sm:p-7">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        {activeImage && !imgFailed && (
          <div className="flex h-44 w-full shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#100d0c]/10 bg-white p-3 sm:w-44">
            <img
              src={activeImage}
              alt={product.name}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-contain"
            />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                {typeof index === "number" && (
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#100d0c] font-mono text-xs font-bold text-[#ece0d8]">
                    #{index + 1}
                  </span>
                )}
                {product.badge && (
                  <span className="inline-flex rounded-full bg-[#c8101a]/10 px-3 py-1 text-xs font-bold text-[#c8101a]">
                    {product.badge}
                  </span>
                )}
                {showLivePrice && activeInStock && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
                    ✓ En stock
                  </span>
                )}
              </div>
              <h3 className="text-xl font-black tracking-tight text-[#100d0c] sm:text-2xl">
                {product.name}
              </h3>
              <p className="text-sm font-semibold text-[#0a2a9c]">
                Ideal para:{" "}
                <span className="font-semibold text-[#100d0c]/80">{product.bestFor}</span>
              </p>
            </div>

            <div className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/12 bg-[#ece0d8]/70 p-1 text-[11px] font-bold">
              <button
                type="button"
                onClick={() => setUserAmazonRegion("ES")}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  region === "ES"
                    ? "bg-[#100d0c] text-[#ece0d8]"
                    : "text-[#100d0c]/70 hover:text-[#100d0c]"
                }`}
              >
                🇪🇸 ES
              </button>
              <button
                type="button"
                onClick={() => setUserAmazonRegion("US")}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  region === "US"
                    ? "bg-[#100d0c] text-[#ece0d8]"
                    : "text-[#100d0c]/70 hover:text-[#100d0c]"
                }`}
              >
                🌎 US·LATAM
              </button>
            </div>
          </div>

          {/* Live ES Price Bar (Strict Hybrid Mode: ONLY in ES when live + price_display) */}
          {showLivePrice && (
            <div className="mt-4 flex flex-wrap items-baseline gap-2.5 rounded-2xl border border-emerald-900/12 bg-[#faf5f2] px-4 py-3">
              <span className="text-2xl font-black tracking-tight text-[#100d0c]">
                {activePriceDisplay}
              </span>
              {activeListPriceDisplay && activeListPriceDisplay !== activePriceDisplay && (
                <span className="font-mono text-sm text-[#100d0c]/50 line-through">
                  {activeListPriceDisplay}
                </span>
              )}
              {activeSavingsPct && activeSavingsPct > 0 && (
                <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                  -{activeSavingsPct}%
                </span>
              )}
              {activeInStock && (
                <span className="ml-auto font-mono text-xs font-bold text-emerald-700">
                  ✓ En stock · Amazon.es
                </span>
              )}
            </div>
          )}

          {/* Out-of-stock Amber Alert + Automatic In-Stock Alternatives */}
          {isLiveES && activeIsOutOfStock && (
            <div className="mt-4 rounded-2xl border border-amber-400/60 bg-amber-50 p-4">
              <p className="text-xs font-black uppercase tracking-wider text-amber-900">
                ⚠ Temporalmente sin stock en Amazon.es
              </p>
              <p className="mt-1 text-xs leading-relaxed text-amber-900/85">
                Este modelo no tiene disponibilidad inmediata ahora mismo. Puedes revisar ofertas
                de terceros o elegir una alternativa equivalente disponible en stock:
              </p>
              {alternatives.length > 0 && (
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {alternatives.slice(0, 2).map((alt) => (
                    <a
                      key={alt.asin}
                      href={
                        alt.detail_page_url ||
                        `https://www.amazon.es/dp/${alt.asin}?tag=charlielingan-21`
                      }
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-amber-300/60 bg-white p-2.5 transition-colors hover:border-[#c8101a]"
                    >
                      {(alt.image_medium_url || alt.image_large_url) && (
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-[#100d0c]/10 bg-white p-1">
                          <img
                            src={alt.image_medium_url || alt.image_large_url || ""}
                            alt={alt.title || product.name}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-xs font-bold text-[#100d0c]">
                          {alt.title || "Alternativa disponible"}
                        </p>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          {alt.price_display && (
                            <span className="font-mono text-xs font-black text-[#c8101a]">
                              {alt.price_display}
                            </span>
                          )}
                          <span className="font-mono text-[10px] font-bold text-emerald-700">
                            ✓ En stock
                          </span>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Interactive GetVariations Selector (ES Live only when >1 variations) */}
          {region === "ES" && variations.length > 1 && (
            <div className="mt-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#100d0c]/65">
                Opciones y acabados disponibles en Amazon.es:
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {variations.slice(0, 6).map((v) => {
                  const isSelected =
                    selectedVariation?.asin === v.asin ||
                    (!selectedVariation && v.asin === liveItem?.asin);
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => setSelectedVarAsin(v.asin)}
                      className={`rounded-full border px-3 py-1 text-xs font-bold transition-all ${
                        isSelected
                          ? "border-[#100d0c] bg-[#100d0c] text-[#ece0d8]"
                          : "border-[#100d0c]/15 bg-[#faf5f2] text-[#100d0c] hover:border-[#c8101a]"
                      }`}
                    >
                      <span>{v.label}</span>
                      {v.price_display && (
                        <span className="ml-1.5 font-mono opacity-80">{v.price_display}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {product.keySpecs.map((spec, idx) => (
            <span
              key={idx}
              className="rounded-lg border border-[#100d0c]/10 bg-[#faf5f2] px-2.5 py-1 font-mono text-xs text-[#100d0c]/85"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      <p className="mt-4 text-[15px] leading-relaxed text-[#100d0c]/85">{product.analysis}</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-emerald-900/10 bg-emerald-50/60 p-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-900">
            Puntos fuertes
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.pros || []).map((pro, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5 font-black text-emerald-700">+</span>
                <span>{pro}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-[#c8101a]/15 bg-[#c8101a]/[0.04] p-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#c8101a]">
            A tener en cuenta
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-[#100d0c]/85">
            {(product.cons || []).map((con, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-0.5 font-black text-[#c8101a]">−</span>
                <span>{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
        <div className="space-y-0.5">
          <p className="text-xs font-semibold text-[#100d0c]/60">
            Enlace verificado de afiliado Amazon · Sin coste extra para ti
          </p>
          {showLivePrice && fetchedAtLabel && (
            <p className="font-mono text-[10px] text-[#100d0c]/50">
              Precio y disponibilidad en Amazon.es actualizados el {fetchedAtLabel}. Pueden variar.
            </p>
          )}
        </div>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={selectedVariation?.asin || liveItem?.asin || product.asinES}
          asinUS={product.asinUS}
          liveUrl={activeUrl}
          live={isLiveES}
          priceDisplay={showLivePrice ? activePriceDisplay : null}
          regionOverride={region}
          label={showLivePrice ? "Ver oferta en Amazon" : "Consultar precio en Amazon"}
        />
      </div>
    </article>
  );
}
