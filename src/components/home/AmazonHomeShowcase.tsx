"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  setUserAmazonRegion,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  resolveLiveProductFromBundle,
  type AmazonBundleResult,
} from "@/lib/amazon-creators-client";

interface FlagshipProduct {
  id: string;
  name: string;
  badge: string;
  highlight: string;
  reviewSlug: string;
  queryES: string;
  queryUS: string;
  asinES?: string;
}

const FLAGSHIP_PRODUCTS: FlagshipProduct[] = [
  {
    id: "schlagwerk-cp404",
    name: "Schlagwerk 2inOne CP404",
    badge: "Referencia 2-en-1",
    highlight: "40 espirales extraíbles · Tapa de haya · Peruano y Flamenco",
    reviewSlug: "schlagwerk-2inone-cp404",
    queryES: "Schlagwerk CP404 2inOne cajon",
    queryUS: "Schlagwerk CP404 2inOne Cajon",
  },
  {
    id: "meinl-mcaj100bk",
    name: "Meinl Headliner MCAJ100BK-MA",
    badge: "Superventas Iniciación",
    highlight: "Tapa de arce · Doble bordonera fija · Ideal acústico y rumba",
    reviewSlug: "meinl-mcaj100bk-ma",
    queryES: "Meinl MCAJ100BK-MA Headliner cajon",
    queryUS: "Meinl MCAJ100BK-MA Headliner Snare Cajon",
  },
  {
    id: "lp-aspire-lpa601",
    name: "LP Aspire Wood Bongos LPA601",
    badge: "Bongós de Madera Top",
    highlight: "Roble de Siam 6¾\" y 8\" · Parches naturales · Aros EZ Curve",
    reviewSlug: "lp-aspire-bongos-lpa601",
    queryES: "Latin Percussion LPA601 Aspire bongos",
    queryUS: "Latin Percussion LPA601 Aspire Wood Bongos",
  },
  {
    id: "shure-beta-91a",
    name: "Shure Beta 91A",
    badge: "Micrófono de Escenario",
    highlight: "Condensador de superficie · Se apoya dentro del cajón sin pie",
    reviewSlug: "shure-beta-91a-cajon",
    queryES: "Shure Beta 91A microfono cajon",
    queryUS: "Shure Beta 91A boundary microphone",
  },
];

export default function AmazonHomeShowcase({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [bundle, setBundle] = useState<AmazonBundleResult | null>(null);
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});
  const pubSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);
    return () => window.removeEventListener(REGION_EVENT, onRegion);
  }, []);

  useEffect(() => {
    if (region !== "ES") {
      setBundle(null);
      return;
    }
    let active = true;
    fetchAmazonBundle({
      searchQueries: FLAGSHIP_PRODUCTS.map((p) => p.queryES),
      country: "ES",
    }).then((res) => {
      if (active) setBundle(res);
    });
    return () => {
      active = false;
    };
  }, [region]);

  const resolvedCards = useMemo(() => {
    return FLAGSHIP_PRODUCTS.map((prod) => {
      const { primary } =
        region === "ES"
          ? resolveLiveProductFromBundle(bundle, {
              asinES: prod.asinES,
              queryES: prod.queryES,
            })
          : { primary: null };
      return { prod, liveItem: primary };
    });
  }, [bundle, region]);

  const latestFetchedAt = useMemo(() => {
    if (region !== "ES") return null;
    for (const c of resolvedCards) {
      if (c.liveItem?.price_display && c.liveItem?.fetched_at) {
        return formatAmazonFetchedAt(c.liveItem.fetched_at);
      }
    }
    return null;
  }, [resolvedCards, region]);

  return (
    <section
      id="vitrina-amazon"
      className="relative z-10 scroll-mt-24 border-b border-[#100d0c]/12 bg-[#faf5f2] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex rounded-full bg-[#100d0c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#ece0d8]">
              Selección Estrella · Catálogo Verificado Amazon
            </span>
            <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
              Los 4 imprescindibles del escenario.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#100d0c]/80">
              Cajones, bongós y microfonía de referencia contrastados por nuestro equipo editorial
              con acceso directo a Amazon España y USA/Latinoamérica.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/12 bg-white p-1 text-xs font-bold shadow-xs">
            <button
              type="button"
              onClick={() => setUserAmazonRegion("ES")}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                region === "ES"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🇪🇸 Amazon España
            </button>
            <button
              type="button"
              onClick={() => setUserAmazonRegion("US")}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                region === "US"
                  ? "bg-[#100d0c] text-[#ece0d8]"
                  : "text-[#100d0c]/70 hover:text-[#100d0c]"
              }`}
            >
              🌎 USA / Latam
            </button>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {resolvedCards.map(({ prod, liveItem }) => {
            const isLiveES = region === "ES" && Boolean(liveItem);
            const showPrice =
              isLiveES && Boolean(liveItem?.price_display) && !liveItem?.is_out_of_stock;
            const imgUrl = isLiveES
              ? liveItem?.image_large_url || liveItem?.image_medium_url || null
              : null;
            const hasLiveReview = pubSet.has(prod.reviewSlug);

            return (
              <article
                key={prod.id}
                className="flex flex-col justify-between overflow-hidden rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-xl"
              >
                <div>
                  {imgUrl && !failedImgs[prod.id] && (
                    <div className="mb-4 flex h-44 w-full items-center justify-center rounded-2xl border border-[#100d0c]/10 bg-white p-3">
                      <img
                        src={imgUrl}
                        alt={prod.name}
                        loading="lazy"
                        onError={() =>
                          setFailedImgs((prev) => ({ ...prev, [prod.id]: true }))
                        }
                        className="h-full w-full object-contain"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex rounded-full bg-[#c8101a]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                      {prod.badge}
                    </span>
                    {showPrice && liveItem?.in_stock && (
                      <span className="inline-flex rounded-full bg-emerald-100 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-800">
                        ✓ En stock
                      </span>
                    )}
                    {isLiveES && liveItem?.is_out_of_stock && (
                      <span className="inline-flex rounded-full bg-amber-100 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-900">
                        Sin stock
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2.5 text-lg font-black leading-snug text-[#100d0c]">
                    {prod.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#100d0c]/75">
                    {prod.highlight}
                  </p>

                  {showPrice && (
                    <div className="mt-3 flex flex-wrap items-baseline gap-2">
                      <span className="text-xl font-black text-[#100d0c]">
                        {liveItem?.price_display}
                      </span>
                      {liveItem?.list_price_display &&
                        liveItem.list_price_display !== liveItem.price_display && (
                          <span className="font-mono text-xs text-[#100d0c]/45 line-through">
                            {liveItem.list_price_display}
                          </span>
                        )}
                      {liveItem?.savings_percentage && liveItem.savings_percentage > 0 && (
                        <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                          -{liveItem.savings_percentage}%
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-5 space-y-2.5 border-t border-[#100d0c]/10 pt-4">
                  <AmazonButton
                    queryES={prod.queryES}
                    queryUS={prod.queryUS}
                    asinES={liveItem?.asin || prod.asinES}
                    liveUrl={liveItem?.detail_page_url}
                    live={isLiveES}
                    regionOverride={region}
                    label="Ver en Amazon"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                  />
                  {hasLiveReview && (
                    <Link
                      href={`/${prod.reviewSlug}/`}
                      className="block text-center font-mono text-[11px] font-bold text-[#100d0c]/70 hover:text-[#c8101a]"
                    >
                      Leer análisis completo →
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {region === "ES" && latestFetchedAt && (
          <p className="mt-6 font-mono text-[11px] text-[#100d0c]/55">
            Precios y disponibilidad de Amazon.es actualizados el {latestFetchedAt}. Como Afiliado
            de Amazon, MiCajon.top percibe comisiones por compras adscritas.
          </p>
        )}
      </div>
    </section>
  );
}
