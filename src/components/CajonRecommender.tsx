"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import AmazonButton from "@/components/AmazonButton";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatAmazonFetchedAt,
  resolveLiveProductFromBundle,
  type AmazonBundleResult,
} from "@/lib/amazon-creators-client";
import {
  BUDGET_OPTIONS,
  getRecommendedInstruments,
  LEVEL_OPTIONS,
  SOUND_OPTIONS,
  STYLE_OPTIONS,
  type BudgetTier,
  type ExperienceLevel,
  type MusicalStyle,
  type SoundProfile,
} from "@/lib/cajon-recommender-data";
import { openMiCajonChat } from "@/lib/chat-constants";

export default function CajonRecommender({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [style, setStyle] = useState<MusicalStyle>("flamenco");
  const [level, setLevel] = useState<ExperienceLevel>("principiante");
  const [sound, setSound] = useState<SoundProfile>("dual-2en1");
  const [budget, setBudget] = useState<BudgetTier>("90-160");
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [bundle, setBundle] = useState<AmazonBundleResult | null>(null);

  const pubSet = useMemo(() => new Set(publishedSlugs), [publishedSlugs]);

  const results = useMemo(
    () => getRecommendedInstruments({ style, level, sound, budget }),
    [style, level, sound, budget]
  );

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

  const queriesKey = useMemo(
    () => results.map((r) => r.item.queryES).join("||"),
    [results]
  );

  useEffect(() => {
    if (region !== "ES") {
      setBundle(null);
      return;
    }
    let active = true;
    fetchAmazonBundle({
      searchQueries: results.map((r) => r.item.queryES),
      country: "ES",
    }).then((res) => {
      if (active) setBundle(res);
    });
    return () => {
      active = false;
    };
  }, [region, queriesKey, results]);

  return (
    <section
      id="recomendador"
      className="relative z-10 scroll-mt-24 border-y border-[#100d0c]/12 bg-[#f5ebe4] py-16 sm:py-24"
    >
      <div className="wrap">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
            Recomendador Interactivo · Catálogo Real Amazon ES/US
          </span>
          <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
            Encuentra tu cajón o percusión ideal.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#100d0c]/82">
            Selecciona tu estilo musical, nivel de experiencia, carácter sonoro y presupuesto. Te
            mostramos los 3 modelos reales mejor valorados de Meinl, Schlagwerk, Latin Percussion,
            La Rosa, J. Leiva, De Gregorio, Sela, Gon Bops y Roland.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Controls */}
          <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm lg:col-span-5 sm:p-8">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                1. Estilo musical principal
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {STYLE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setStyle(opt.value)}
                    className={`rounded-2xl border px-3.5 py-2.5 text-left transition-all ${
                      style === opt.value
                        ? "border-[#100d0c] bg-[#100d0c] text-[#ece0d8] shadow-sm"
                        : "border-[#100d0c]/12 bg-[#faf5f2] text-[#100d0c] hover:border-[#c8101a]/50"
                    }`}
                  >
                    <span className="block text-sm font-black">{opt.label}</span>
                    <span
                      className={`block text-[11px] ${
                        style === opt.value ? "text-[#ece0d8]/75" : "text-[#100d0c]/60"
                      }`}
                    >
                      {opt.hint}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
                2. Nivel de experiencia
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {LEVEL_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setLevel(opt.value)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-black transition-all ${
                      level === opt.value
                        ? "border-[#0a2a9c] bg-[#0a2a9c] text-white"
                        : "border-[#100d0c]/15 bg-[#faf5f2] text-[#100d0c] hover:border-[#0a2a9c]/60"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a4a00]">
                3. Tipo de sonido o instrumento
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SOUND_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setSound(opt.value)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-black transition-all ${
                      sound === opt.value
                        ? "border-[#7a4a00] bg-[#7a4a00] text-white"
                        : "border-[#100d0c]/15 bg-[#faf5f2] text-[#100d0c] hover:border-[#7a4a00]/60"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
                4. Presupuesto orientativo
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {BUDGET_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setBudget(opt.value)}
                    className={`rounded-xl border px-3 py-2 text-xs font-black transition-all ${
                      budget === opt.value
                        ? "border-[#c8101a] bg-[#c8101a] text-white"
                        : "border-[#100d0c]/15 bg-[#faf5f2] text-[#100d0c] hover:border-[#c8101a]/60"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#100d0c]/10 bg-[#f6eee9] p-4 text-xs leading-relaxed text-[#100d0c]/80">
              ¿Dudas entre dos modelos o necesitas asesoría para microfonear tu cajón?{" "}
              <button
                type="button"
                onClick={() =>
                  openMiCajonChat(
                    `Busco recomendación para estilo ${style}, nivel ${level}, sonido ${sound} y presupuesto ${budget}.`
                  )
                }
                className="font-black text-[#c8101a] underline hover:text-[#100d0c]"
              >
                Pregúntale al asesor IA de MiCajon.top
              </button>
              .
            </div>
          </div>

          {/* Results */}
          <div className="space-y-4 lg:col-span-7">
            {results.map(({ item }, idx) => {
              const hasLiveReview = pubSet.has(item.reviewSlug);
              const { primary: liveItem } =
                region === "ES"
                  ? resolveLiveProductFromBundle(bundle, { queryES: item.queryES })
                  : { primary: null };
              const isLiveES = region === "ES" && Boolean(liveItem);
              const showPrice =
                isLiveES && Boolean(liveItem?.price_display) && !liveItem?.is_out_of_stock;
              const imgUrl = isLiveES
                ? liveItem?.image_medium_url || liveItem?.image_large_url || null
                : null;
              const fetchedLabel = showPrice
                ? formatAmazonFetchedAt(liveItem?.fetched_at)
                : null;

              return (
                <article
                  key={item.id}
                  className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm transition-all hover:border-[#c8101a]/45 hover:shadow-md"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    {imgUrl && (
                      <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border border-[#100d0c]/10 bg-white p-2">
                        <img
                          src={imgUrl}
                          alt={item.name}
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#100d0c] font-mono text-xs font-bold text-[#ece0d8]">
                          #{idx + 1}
                        </span>
                        <span className="rounded-full bg-[#c8101a]/10 px-3 py-0.5 font-mono text-[11px] font-bold uppercase text-[#c8101a]">
                          {idx === 0 ? "Mejor Coincidencia" : item.categoryLabel}
                        </span>
                        {showPrice && liveItem?.in_stock && (
                          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
                            ✓ En stock
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 text-xl font-black tracking-tight text-[#100d0c] sm:text-2xl">
                        {item.name}
                      </h3>
                      {showPrice && (
                        <div className="mt-2 flex flex-wrap items-baseline gap-2">
                          <span className="text-lg font-black text-[#100d0c]">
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
                  </div>

                  <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                    <div className="rounded-xl bg-[#faf5f2] px-3 py-2 text-[#100d0c]/85">
                      <span className="font-mono font-bold uppercase text-[#7a4a00]">Madera / Cuerpo: </span>
                      {item.wood}
                    </div>
                    <div className="rounded-xl bg-[#faf5f2] px-3 py-2 text-[#100d0c]/85">
                      <span className="font-mono font-bold uppercase text-[#0a2a9c]">Sistema: </span>
                      {item.snareSystem}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#100d0c]/82">
                    <strong className="text-[#100d0c]">{item.acousticHighlight}.</strong>{" "}
                    {item.whyChoose}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#100d0c]/10 pt-4">
                    <div>
                      {hasLiveReview ? (
                        <Link
                          href={`/${item.reviewSlug}/`}
                          className="text-sm font-black text-[#100d0c] underline decoration-[#c8101a] decoration-2 underline-offset-4 hover:text-[#c8101a]"
                        >
                          Leer análisis técnico completo →
                        </Link>
                      ) : (
                        <Link
                          href="/guias/"
                          className="text-sm font-bold text-[#100d0c]/75 hover:text-[#c8101a]"
                        >
                          Ver comparativas del catálogo →
                        </Link>
                      )}
                      {fetchedLabel && (
                        <p className="mt-1 font-mono text-[10px] text-[#100d0c]/50">
                          Amazon.es actualizado: {fetchedLabel}
                        </p>
                      )}
                    </div>
                    <AmazonButton
                      queryES={item.queryES}
                      queryUS={item.queryUS}
                      asinES={liveItem?.asin}
                      liveUrl={liveItem?.detail_page_url}
                      live={isLiveES}
                      regionOverride={region}
                      label="Ver en Amazon"
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
