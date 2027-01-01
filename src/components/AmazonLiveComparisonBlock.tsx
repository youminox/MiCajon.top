"use client";

import { useEffect, useMemo, useState } from "react";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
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
import type { ArticleProduct, TransactionalSubtype } from "@/lib/types";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  articleType: "informational" | "transactional";
  transactionalSubtype: TransactionalSubtype | null;
}

export default function AmazonLiveComparisonBlock({
  products,
  articleType,
  transactionalSubtype,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [bundle, setBundle] = useState<AmazonBundleResult | null>(null);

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

  const asinsKey = useMemo(
    () =>
      products
        .map((p) => p.asinES || "")
        .filter(Boolean)
        .join(","),
    [products]
  );

  const queriesKey = useMemo(
    () =>
      products
        .map((p) => p.queryES)
        .filter(Boolean)
        .join("||"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) {
      setBundle(null);
      return;
    }

    let active = true;
    const asins = products.map((p) => p.asinES || "").filter(Boolean);
    const searchQueries = products.map((p) => p.queryES).filter(Boolean);
    const firstAsin = asins[0];

    fetchAmazonBundle({
      asins,
      searchQueries,
      variationAsin: firstAsin,
      country: "ES",
    }).then((res) => {
      if (!active) return;
      setBundle(res);
    });

    return () => {
      active = false;
    };
  }, [region, asinsKey, queriesKey, products]);

  const resolvedList = useMemo(() => {
    return products.map((prod) => {
      const resolved =
        region === "ES"
          ? resolveLiveProductFromBundle(bundle, {
              asinES: prod.asinES,
              queryES: prod.queryES,
            })
          : { primary: null, alternatives: [] };
      return { product: prod, ...resolved };
    });
  }, [products, bundle, region]);

  const latestFetchedAt = useMemo(() => {
    if (region !== "ES") return null;
    for (const row of resolvedList) {
      if (row.primary?.price_display && row.primary?.fetched_at) {
        return formatAmazonFetchedAt(row.primary.fetched_at);
      }
    }
    return null;
  }, [resolvedList, region]);

  const heading =
    articleType === "transactional"
      ? transactionalSubtype === "single-product"
        ? "Análisis en detalle y alternativas reales en Amazon"
        : transactionalSubtype === "vs-comparison"
          ? "Modelos enfrentados cara a cara en Amazon"
          : "Mejores modelos seleccionados en Amazon"
      : "Instrumento recomendado en Amazon para esta guía";

  return (
    <section id="modelos-analizados" className="scroll-mt-28 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-black tracking-tight text-[#100d0c] sm:text-3xl">
            {heading}
          </h2>
          <p className="text-xs font-semibold text-[#100d0c]/65">
            {region === "ES"
              ? "Catálogo conectado a Amazon España (EUR) · Enlaces de afiliado verificados"
              : "Enlaces directos a Amazon USA / Latinoamérica"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/12 bg-white p-1 text-[11px] font-bold shadow-xs">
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

          {products.length >= 2 && (
            <div
              role="group"
              aria-label="Cambiar vista de comparativa"
              className="inline-flex items-center gap-1 rounded-full border border-[#100d0c]/12 bg-white p-1 text-[11px] font-bold shadow-xs"
            >
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`rounded-full px-3 py-1 transition-colors ${
                  viewMode === "cards"
                    ? "bg-[#c8101a] text-white"
                    : "text-[#100d0c]/70 hover:text-[#100d0c]"
                }`}
              >
                Tarjetas
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`rounded-full px-3 py-1 transition-colors ${
                  viewMode === "table"
                    ? "bg-[#c8101a] text-white"
                    : "text-[#100d0c]/70 hover:text-[#100d0c]"
                }`}
              >
                Tabla Comparativa
              </button>
            </div>
          )}
        </div>
      </div>

      {viewMode === "cards" ? (
        <div className="space-y-6">
          {resolvedList.map(({ product, primary, alternatives }, idx) => (
            <AmazonProductCard
              key={`${product.name}-${idx}`}
              product={product}
              index={idx}
              liveItem={primary}
              liveAlternatives={alternatives}
              initialVariations={
                idx === 0 &&
                region === "ES" &&
                bundle?.variations &&
                bundle.variations.length > 1
                  ? bundle.variations
                  : []
              }
              managedExternally
              regionOverride={region}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          <div className="overflow-x-auto rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm">
            <table className="w-full min-w-[660px] border-collapse text-left text-sm">
              <thead className="bg-[#100d0c] text-[#ece0d8]">
                <tr>
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">Modelo</th>
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                    Ideal para / Claves
                  </th>
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase">
                    Disponibilidad
                  </th>
                  <th className="px-4 py-3.5 font-mono text-xs font-bold uppercase text-right">
                    Amazon
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#100d0c]/10">
                {resolvedList.map(({ product, primary }, idx) => {
                  const isLiveES = region === "ES" && Boolean(primary);
                  const showPrice =
                    isLiveES && Boolean(primary?.price_display) && !primary?.is_out_of_stock;
                  const img = isLiveES
                    ? primary?.image_medium_url || primary?.image_large_url || null
                    : null;

                  return (
                    <tr key={`${product.name}-${idx}`} className="hover:bg-[#f6eee9]/65">
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          {img && (
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1.5">
                              <img
                                src={img}
                                alt={product.name}
                                loading="lazy"
                                className="h-full w-full object-contain"
                              />
                            </div>
                          )}
                          <div>
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-mono text-[11px] font-bold text-[#100d0c]/60">
                                #{idx + 1}
                              </span>
                              {product.badge && (
                                <span className="rounded-full bg-[#c8101a]/10 px-2 py-0.5 text-[10px] font-bold text-[#c8101a]">
                                  {product.badge}
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 font-black text-[#100d0c]">{product.name}</p>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 py-4">
                        <p className="text-xs font-semibold text-[#100d0c]/85">
                          {product.bestFor}
                        </p>
                        {product.keySpecs && product.keySpecs.length > 0 && (
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            {product.keySpecs.slice(0, 2).map((spec, sIdx) => (
                              <span
                                key={sIdx}
                                className="rounded bg-[#faf5f2] px-1.5 py-0.5 font-mono text-[10px] text-[#100d0c]/75"
                              >
                                {spec}
                              </span>
                            ))}
                          </div>
                        )}
                      </td>

                      <td className="px-4 py-4">
                        {showPrice ? (
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-baseline gap-1.5">
                              <span className="text-base font-black text-[#100d0c]">
                                {primary?.price_display}
                              </span>
                              {primary?.list_price_display &&
                                primary.list_price_display !== primary.price_display && (
                                  <span className="font-mono text-xs text-[#100d0c]/50 line-through">
                                    {primary.list_price_display}
                                  </span>
                                )}
                              {primary?.savings_percentage && primary.savings_percentage > 0 && (
                                <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                  -{primary.savings_percentage}%
                                </span>
                              )}
                            </div>
                            {primary?.in_stock && (
                              <span className="block font-mono text-[11px] font-bold text-emerald-700">
                                ✓ En stock
                              </span>
                            )}
                          </div>
                        ) : isLiveES && primary?.is_out_of_stock ? (
                          <span className="inline-flex rounded-full bg-amber-100 px-2.5 py-1 font-mono text-[11px] font-bold text-amber-900">
                            Sin stock temporal
                          </span>
                        ) : (
                          <span className="font-mono text-xs text-[#100d0c]/60">
                            Consultar en {region === "ES" ? "Amazon.es" : "Amazon.com"}
                          </span>
                        )}
                      </td>

                      <td className="px-4 py-4 text-right">
                        <AmazonButton
                          queryES={product.queryES}
                          queryUS={product.queryUS}
                          asinES={primary?.asin || product.asinES}
                          asinUS={product.asinUS}
                          liveUrl={primary?.detail_page_url}
                          live={isLiveES}
                          regionOverride={region}
                          label="Ver oferta"
                          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#c8101a] px-4 py-2 text-xs font-black text-white transition-colors hover:bg-[#a90c15]"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {region === "ES" && latestFetchedAt && (
            <p className="font-mono text-[11px] text-[#100d0c]/55">
              Precios y disponibilidad de Amazon.es actualizados el {latestFetchedAt}. Sujetos a
              cambios en el momento de la compra.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
