import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial | ${SITE_DOMAIN}`,
  description: `Cómo investigamos, comparamos y evaluamos cajones peruanos, flamencos, bongós, congas, pedales y micrófonos en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-[2.25rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-11">
          <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase text-white">
            Metodología Editorial · E-E-A-T
          </span>
          <h1 className="mt-4 text-3xl font-black tracking-[-0.045em] text-white sm:text-5xl">
            Sobre {SITE_DOMAIN} y cómo evaluamos los instrumentos
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#ece0d8]/80">
            Guía independiente en español dedicada a cajones peruanos, cajones flamencos,
            instrumentos de percusión latina, sonorización y accesorios, propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-white underline">
              {LEGAL_OWNER.name}
            </Link>
            .
          </p>
        </header>

        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-7 shadow-sm sm:p-10">
          <h2 className="text-2xl font-black text-[#100d0c]">
            Cómo investigamos y comparamos cada cajón e instrumento
          </h2>
          <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
            En <strong>{SITE_DOMAIN}</strong> no publicamos reseñas genéricas ni listados sin base
            técnica. Cada comparativa y análisis de modelo individual parte de cinco criterios
            comprobables del catálogo real de Amazon España y Amazon USA/Latinoamérica:
          </p>
          <ul className="space-y-3 text-[15.5px] text-[#100d0c]/85">
            <li>
              <strong>1. Construcción y maderas reales:</strong> distinguimos entre abedul báltico
              multicapa, haya, cedro, mohena, roble de Siam y chasis de MDF acústico, indicando cómo
              influye el grosor de la tapa (2.5 a 3.5 mm) en la respuesta dinámica.
            </li>
            <li>
              <strong>2. Sistema interno de chasquido y versatilidad:</strong> comparamos cuerdas de
              guitarra afinables en V, bordoneras fijas, sistemas extraíbles 2-en-1 (Schlagwerk
              2inOne, Sela) y cajones peruanos puros sin bordón.
            </li>
            <li>
              <strong>3. Ergonomía y altura real:</strong> evaluamos bordes redondeados, tapas
              inclinadas, altura (38 cm compacto, 45 cm medio/cadete, 48–50 cm adulto) y comodidad
              en sesiones prolongadas.
            </li>
            <li>
              <strong>4. Comportamiento en directo y grabación:</strong> contrastamos pastillas
              internas, micrófonos boundary (Shure Beta 91A, Sennheiser e 901, Behringer BA 19A) y
              dinámicos clásicos (SM57, Audix D6, AKG D112).
            </li>
            <li>
              <strong>5. Relación calidad-precio y disponibilidad real:</strong> analizamos modelos
              verificados de marcas contrastadas y señalamos sus puntos débiles con total honestidad.
            </li>
          </ul>

          <h2 className="pt-2 text-2xl font-black text-[#100d0c]">
            Independencia editorial y contacto
          </h2>
          <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
            Este proyecto es gestionado y editado bajo la responsabilidad de{" "}
            <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address}). Si detectas cualquier dato
            técnico actualizable o quieres sugerir un instrumento, escríbenos a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#c8101a] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
