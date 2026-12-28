"use client";

import { useEffect, useRef } from "react";
import { scrollToRecommender } from "@/lib/chat-constants";

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

export default function RavelCajonShowcaseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const visual1Ref = useRef<HTMLDivElement | null>(null);
  const visual2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!section || !path || !svg) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let totalLen = 0;
    let secTop = 0;
    let secHeight = 1;
    let rafId = 0;

    function buildThread() {
      if (!section || !path || !svg || !visual1Ref.current || !visual2Ref.current) return;
      const rect = section.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      secTop = rect.top + window.scrollY;
      secHeight = Math.max(1, H);

      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      const strokeW = Math.max(5, W * 0.0065);
      path.setAttribute("stroke-width", strokeW.toFixed(2));

      const isMobile = W <= 760;
      const startX = isMobile ? W - 9 : W - 26;

      const r1 = visual1Ref.current.getBoundingClientRect();
      const r2 = visual2Ref.current.getBoundingClientRect();
      const p1 = { x: r1.left - rect.left + r1.width / 2, y: r1.top - rect.top + r1.height / 2 };
      const p2 = { x: r2.left - rect.left + r2.width / 2, y: r2.top - rect.top + r2.height / 2 };

      const pts: { x: number; y: number }[] = isMobile
        ? [
            { x: startX, y: 0 },
            p1,
            { x: startX, y: p1.y + (p2.y - p1.y) * 0.45 },
            p2,
            { x: startX, y: H },
          ]
        : [
            { x: startX, y: 0 },
            p1,
            p2,
            { x: W * 0.5, y: H },
          ];

      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1];
        const b = pts[i];
        const m = (b.y - a.y) * 0.55;
        d += ` C ${a.x.toFixed(1)} ${(a.y + m).toFixed(1)}, ${b.x.toFixed(1)} ${(b.y - m).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
      }

      path.setAttribute("d", d);
      totalLen = path.getTotalLength();
      path.style.strokeDasharray = `${totalLen}`;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
      } else {
        updateDash();
      }
    }

    function updateDash() {
      if (!path || totalLen <= 0) return;
      if (reducedMotion) {
        path.style.strokeDashoffset = "0";
        return;
      }
      const prog = clamp((window.scrollY + window.innerHeight * 0.72 - secTop) / secHeight, 0, 1);
      path.style.strokeDashoffset = `${(totalLen * (1 - prog)).toFixed(1)}`;
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateDash);
    }

    buildThread();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", buildThread, { passive: true });
    window.addEventListener("load", buildThread, { passive: true });
    document.fonts?.ready.then(buildThread).catch(() => {});

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", buildThread);
      window.removeEventListener("load", buildThread);
    };
  }, []);

  return (
    <section id="instrumentos" ref={sectionRef}>
      {/* Self-drawing Continuous Crimson Acoustic Cord */}
      <svg id="yarn" ref={svgRef} aria-hidden="true">
        <path
          ref={pathRef}
          fill="none"
          stroke="#c8101a"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <div className="instrumentos-inner">
        <h2
          className="ravel-h"
          style={{ fontSize: "clamp(46px, 8.6vw, 160px)" }}
        >
          Dos almas.
          <br />
          Una sola caja.
        </h2>

        {/* Row 1: El Alma Peruana (visual left, copy right) */}
        <article id="peruano-showcase" className="row">
          <div ref={visual1Ref} className="row-visual">
            <div className="relative flex aspect-square w-full max-w-[520px] items-center justify-center rounded-[2.5rem] border border-[#100d0c]/12 bg-[#f6eee9]/95 p-8 shadow-xl backdrop-blur-sm">
              <svg viewBox="0 0 420 420" className="h-full w-full" role="img" aria-label="Cajón peruano tradicional de madera de cedro y mohena">
                <defs>
                  <linearGradient id="cedarFront" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#d99d3b" />
                    <stop offset="55%" stopColor="#9e5f14" />
                    <stop offset="100%" stopColor="#693b06" />
                  </linearGradient>
                  <linearGradient id="cedarSide" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#4f2d08" />
                    <stop offset="100%" stopColor="#2c1704" />
                  </linearGradient>
                </defs>
                <ellipse cx="215" cy="378" rx="125" ry="18" fill="rgba(16,13,12,0.18)" />
                {/* Side depth */}
                <polygon points="295,62 342,84 342,348 295,368" fill="url(#cedarSide)" />
                {/* Top face */}
                <polygon points="105,62 295,62 342,84 152,84" fill="#b77722" />
                {/* Front tapa */}
                <rect x="105" y="62" width="190" height="306" rx="10" fill="url(#cedarFront)" stroke="#2c1704" strokeWidth="4" />
                {/* Subtle acoustic woodgrain lines */}
                <path d="M126 95 Q180 180 132 340" stroke="rgba(255,244,224,0.22)" strokeWidth="3" fill="none" />
                <path d="M200 85 Q245 200 198 348" stroke="rgba(255,244,224,0.18)" strokeWidth="3" fill="none" />
                <path d="M262 98 Q240 215 268 338" stroke="rgba(16,13,12,0.18)" strokeWidth="2.5" fill="none" />
                {/* Acoustic center bass pulse */}
                <circle cx="200" cy="230" r="56" stroke="#ece0d8" strokeWidth="2.5" strokeDasharray="6 6" fill="none" opacity="0.55" />
                <circle cx="200" cy="230" r="24" fill="#100d0c" opacity="0.2" />
                {/* Brass perimeter nails/screws */}
                <circle cx="122" cy="80" r="4" fill="#ece0d8" />
                <circle cx="278" cy="80" r="4" fill="#ece0d8" />
                <circle cx="122" cy="350" r="4" fill="#ece0d8" />
                <circle cx="278" cy="350" r="4" fill="#ece0d8" />
              </svg>
            </div>
          </div>

          <div className="row-copy">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a4a00]">
              Tradición Afroperuana · Madera Pura y Sistemas 2-en-1
            </span>
            <h3 className="mt-3">El Alma Peruana.</h3>
            <p>
              Madera noble sin bordones: grave redondo en el centro y agudo seco de madera viva para
              festejo, landó, marinera y vals criollo — o convertible en un segundo en modelos
              2inOne con bordonera extraíble.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <button type="button" onClick={scrollToRecommender} className="btn text-base">
                Recomendar mi cajón
              </button>
              <a href="/categoria/cajones-peruanos-2en1/" className="more">
                Ver cajones peruanos
              </a>
            </div>
          </div>
        </article>

        {/* Row 2: El Duende Flamenco (copy left, visual right on desktop) */}
        <article id="flamenco-showcase" className="row">
          <div
            ref={visual2Ref}
            className="row-visual row-second-visual"
            style={{ order: 2 }}
          >
            <div className="relative flex aspect-square w-full max-w-[520px] items-center justify-center rounded-[2.5rem] border border-[#100d0c]/12 bg-[#100d0c] p-8 shadow-xl">
              <svg viewBox="0 0 420 420" className="h-full w-full" role="img" aria-label="Cajón flamenco con cuerdas en V afinables y tapa de abedul báltico">
                <defs>
                  <linearGradient id="birchFront" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#f3e5d8" />
                    <stop offset="60%" stopColor="#d9c1ab" />
                    <stop offset="100%" stopColor="#b59477" />
                  </linearGradient>
                </defs>
                <ellipse cx="210" cy="378" rx="125" ry="18" fill="rgba(255,255,255,0.08)" />
                {/* Matte black birch cabinet */}
                <polygon points="292,62 340,84 340,348 292,368" fill="#1e2438" />
                <rect x="102" y="62" width="190" height="306" rx="10" fill="url(#birchFront)" stroke="#0a2a9c" strokeWidth="4" />
                {/* Internal V-Strings X-Ray motif */}
                <line x1="152" y1="74" x2="197" y2="352" stroke="#0a2a9c" strokeWidth="3.5" strokeDasharray="5 4" />
                <line x1="164" y1="74" x2="197" y2="352" stroke="#0a2a9c" strokeWidth="2.2" />
                <line x1="242" y1="74" x2="197" y2="352" stroke="#0a2a9c" strokeWidth="3.5" strokeDasharray="5 4" />
                <line x1="230" y1="74" x2="197" y2="352" stroke="#0a2a9c" strokeWidth="2.2" />
                {/* Crimson Clap-Corner highlights */}
                <circle cx="122" cy="84" r="14" fill="#c8101a" opacity="0.88" />
                <circle cx="272" cy="84" r="14" fill="#c8101a" opacity="0.88" />
                <circle cx="122" cy="84" r="4" fill="#ffffff" />
                <circle cx="272" cy="84" r="4" fill="#ffffff" />
                {/* Soundwave arc */}
                <path d="M135 200 Q197 168 259 200" stroke="#c8101a" strokeWidth="4" fill="none" strokeLinecap="round" />
                <path d="M150 226 Q197 202 244 226" stroke="#0a2a9c" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          <div
            className="row-copy row-second-copy"
            style={{ paddingLeft: "clamp(0px, 5vw, 90px)" }}
          >
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
              Cuerdas en V · Bordoneras y Clap Corners
            </span>
            <h3 className="mt-3">El Duende Flamenco.</h3>
            <p>
              Tapa fina de abedul báltico, esquinas superiores ajustables y cuerdas tensables para
              bulerías, rumba, tangos, pop acústico y escenarios microfoneados con pegada inmediata.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <a href="/categoria/cajones-flamencos/" className="btn text-base">
                Explorar cajones flamencos
              </a>
              <a href="/categoria/microfonos-sonorizacion/" className="more">
                Cómo microfonearlo
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
