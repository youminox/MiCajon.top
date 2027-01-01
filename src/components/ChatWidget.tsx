"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  detectUserAmazonRegion,
  REGION_EVENT,
  type AmazonRegion,
} from "@/lib/amazon";
import { formatAmazonFetchedAt } from "@/lib/amazon-creators-client";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatRecommendedProduct {
  asin?: string | null;
  title: string;
  badge?: string | null;
  highlight?: string | null;
  image_url?: string | null;
  url: string;
  live?: boolean;
  region?: AmazonRegion;
  price_display?: string | null;
  list_price_display?: string | null;
  savings_percentage?: number | null;
  in_stock?: boolean;
  is_out_of_stock?: boolean;
  fetched_at?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  recommended_products?: ChatRecommendedProduct[];
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor especializado en percusión de MiCajon.top. Cuéntame qué estilo tocas (flamenco, afroperuano, acústico o salsa), tu nivel y presupuesto, y te ayudo a elegir cajón, bongós, congas, pedal o micrófono ideal en Amazon.";

const INITIAL_SUGGESTIONS = [
  "¿Schlagwerk 2inOne CP404 o Meinl Snarecraft SC100 para empezar?",
  "¿Qué diferencia real hay entre un cajón peruano y un cajón flamenco?",
  "¿Qué micrófono conviene más para cajón en directo: Shure Beta 91A o Behringer BA 19A?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("micajon-visitor");
  const [region, setRegion] = useState<AmazonRegion>("ES");
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onRegion = (e: Event) => {
      const custom = e as CustomEvent<AmazonRegion>;
      if (custom.detail === "ES" || custom.detail === "US") {
        setRegion(custom.detail);
      }
    };
    window.addEventListener(REGION_EVENT, onRegion);

    try {
      let vid = localStorage.getItem("micajon_visitor_id");
      if (!vid) {
        vid = `mc-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("micajon_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => {
      window.removeEventListener(REGION_EVENT, onRegion);
      window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function trackProductClick(prod: ChatRecommendedProduct) {
    try {
      fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          action: "track_click",
          session_id: sessionId,
          visitor_id: visitorId,
          article_slug: prod.asin || "chat-product",
          article_title: prod.title,
          category: "chat-amazon-product",
          target_url: prod.url,
          page_url:
            typeof window !== "undefined" ? window.location.href : "https://micajon.top/",
        }),
      }).catch(() => {});
    } catch {
      // never block link navigation
    }
  }

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    const currentRegion = detectUserAmazonRegion();
    setRegion(currentRegion);
    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          region: currentRegion,
          page_url:
            typeof window !== "undefined" ? window.location.href : "https://micajon.top/",
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.session_id) setSessionId(data.session_id);
      const products: ChatRecommendedProduct[] = Array.isArray(data?.recommended_products)
        ? data.recommended_products
        : [];
      if (data?.reply) {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply, recommended_products: products },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "Puedes probar nuestro Recomendador Interactivo en MiCajon.top/recomendador/ o escribirnos a info@charlielingan.com.",
            recommended_products: products,
          },
        ]);
      }
      if (Array.isArray(data?.suggested_options) && data.suggested_options.length > 0) {
        setSuggestions(data.suggested_options.slice(0, 3));
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Hubo un problema temporal de conexión. Mientras tanto, prueba el Recomendador en /recomendador/ o inténtalo en unos segundos.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {open ? (
        <div className="flex h-[540px] w-[min(92vw,400px)] flex-col overflow-hidden rounded-[1.75rem] border border-[#100d0c]/20 bg-[#faf5f2] shadow-2xl">
          <div className="flex items-center justify-between bg-[#100d0c] px-5 py-4 text-[#ece0d8]">
            <div>
              <p className="font-black tracking-tight text-white">
                Asesor MiCajon<span className="text-[#c8101a]">.</span>
              </p>
              <p className="font-mono text-[11px] text-[#ece0d8]/70">
                Cajones, Ritmos y Percusión · {region === "ES" ? "Amazon ES" : "Amazon US"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm text-white hover:bg-[#c8101a]"
              aria-label="Cerrar chat"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((m, i) => {
              const prods = m.recommended_products || [];
              const liveTimestamp = prods.find(
                (p) => p.region === "ES" && p.live && p.price_display && p.fetched_at
              )?.fetched_at;
              const formattedTs = formatAmazonFetchedAt(liveTimestamp);

              return (
                <div key={i} className="space-y-2">
                  <div
                    className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      m.role === "user"
                        ? "ml-auto bg-[#100d0c] text-[#ece0d8]"
                        : "border border-[#100d0c]/10 bg-white text-[#100d0c]"
                    }`}
                  >
                    {m.content}
                  </div>

                  {m.role === "assistant" && prods.length > 0 && (
                    <div className="space-y-2 pl-0.5">
                      {prods.slice(0, 3).map((prod, pIdx) => {
                        const imgKey = `${i}-${pIdx}-${prod.asin || prod.title}`;
                        const showLiveESPrice =
                          prod.region === "ES" &&
                          prod.live === true &&
                          Boolean(prod.price_display) &&
                          !prod.is_out_of_stock;
                        const storeLabel =
                          prod.region === "US" ? "Ver en Amazon.com" : "Ver en Amazon.es";

                        return (
                          <div
                            key={imgKey}
                            className="flex items-start gap-2.5 rounded-2xl border border-[#100d0c]/12 bg-white p-2.5 shadow-xs"
                          >
                            {prod.image_url && !brokenImages[imgKey] && (
                              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-[#100d0c]/10 bg-white p-1">
                                <img
                                  src={prod.image_url}
                                  alt={prod.title}
                                  loading="lazy"
                                  onError={() =>
                                    setBrokenImages((prev) => ({ ...prev, [imgKey]: true }))
                                  }
                                  className="h-full w-full object-contain"
                                />
                              </div>
                            )}

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1">
                                {prod.badge && (
                                  <span className="rounded-full bg-[#c8101a]/10 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-[#c8101a]">
                                    {prod.badge}
                                  </span>
                                )}
                                {showLiveESPrice && prod.in_stock && (
                                  <span className="rounded-full bg-emerald-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-800">
                                    ✓ En stock
                                  </span>
                                )}
                              </div>

                              <p className="mt-1 line-clamp-2 text-xs font-black leading-snug text-[#100d0c]">
                                {prod.title}
                              </p>

                              {prod.highlight && (
                                <p className="mt-0.5 line-clamp-1 text-[11px] text-[#100d0c]/65">
                                  {prod.highlight}
                                </p>
                              )}

                              {showLiveESPrice && (
                                <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
                                  <span className="font-mono text-sm font-black text-[#100d0c]">
                                    {prod.price_display}
                                  </span>
                                  {prod.list_price_display &&
                                    prod.list_price_display !== prod.price_display && (
                                      <span className="font-mono text-[11px] text-[#100d0c]/45 line-through">
                                        {prod.list_price_display}
                                      </span>
                                    )}
                                  {prod.savings_percentage && prod.savings_percentage > 0 && (
                                    <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[9px] font-bold text-white">
                                      -{prod.savings_percentage}%
                                    </span>
                                  )}
                                </div>
                              )}

                              <a
                                href={prod.url}
                                target="_blank"
                                rel="nofollow sponsored noopener noreferrer"
                                onClick={() => trackProductClick(prod)}
                                className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#c8101a] px-3 py-1 text-[11px] font-black text-white transition-colors hover:bg-[#a90c15]"
                              >
                                <span>{storeLabel}</span>
                                <span aria-hidden="true">↗</span>
                              </a>
                            </div>
                          </div>
                        );
                      })}
                      {formattedTs && (
                        <p className="px-1 font-mono text-[9px] text-[#100d0c]/50">
                          Precios Amazon.es actualizados: {formattedTs}. Enlaces de afiliado.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
            {loading && (
              <div className="max-w-[75%] rounded-2xl border border-[#100d0c]/10 bg-white px-3.5 py-2.5 text-xs font-bold text-[#100d0c]/60">
                Afinando respuesta...
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#100d0c]/10 bg-[#f5ebe4] px-3 py-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#100d0c]/15 bg-white px-2.5 py-1 text-left text-[11px] font-bold text-[#100d0c] hover:border-[#c8101a] hover:text-[#c8101a]"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-[#100d0c]/12 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escribe tu duda sobre cajones o percusión..."
              className="flex-1 rounded-full border border-[#100d0c]/15 bg-[#faf5f2] px-4 py-2 text-sm text-[#100d0c] placeholder:text-[#100d0c]/45 focus:border-[#c8101a] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-full bg-[#c8101a] px-4 text-xs font-black text-white transition-colors hover:bg-[#a90c15] disabled:opacity-40"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#100d0c] px-5 py-3.5 text-sm font-black text-[#ece0d8] shadow-xl transition-transform hover:scale-105 hover:bg-[#c8101a] hover:text-white"
          aria-label="Abrir chat de asesoría de percusión"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#c8101a] ring-4 ring-[#c8101a]/25" />
          <span>Asesor Percusión IA</span>
        </button>
      )}
    </div>
  );
}
