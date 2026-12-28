"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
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
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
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
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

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
          page_url: typeof window !== "undefined" ? window.location.href : "https://micajon.top/",
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.session_id) setSessionId(data.session_id);
      if (data?.reply) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "Puedes probar nuestro Recomendador Interactivo en MiCajon.top/recomendador/ o escribirnos a info@charlielingan.com.",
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
        <div className="flex h-[510px] w-[min(92vw,385px)] flex-col overflow-hidden rounded-[1.75rem] border border-[#100d0c]/20 bg-[#faf5f2] shadow-2xl">
          <div className="flex items-center justify-between bg-[#100d0c] px-5 py-4 text-[#ece0d8]">
            <div>
              <p className="font-black tracking-tight text-white">
                Asesor MiCajon<span className="text-[#c8101a]">.</span>
              </p>
              <p className="font-mono text-[11px] text-[#ece0d8]/70">
                Cajones, Ritmos y Percusión · En español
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
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-[#100d0c] text-[#ece0d8]"
                    : "border border-[#100d0c]/10 bg-white text-[#100d0c]"
                }`}
              >
                {m.content}
              </div>
            ))}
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
