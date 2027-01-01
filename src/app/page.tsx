import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import RavelCajonScrollFilm from "@/components/home/RavelCajonScrollFilm";
import RavelCajonShowcaseSection from "@/components/home/RavelCajonShowcaseSection";
import AmazonHomeShowcase from "@/components/home/AmazonHomeShowcase";
import CajonRecommender from "@/components/CajonRecommender";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Guía de Cajones Peruanos, Flamencos y Percusión`,
  description:
    "Guía especializada en español sobre cajones peruanos, flamencos, electroacústicos, bongós, congas, pedales y micrófonos. Recomendador interactivo y comparativas reales de Meinl, Schlagwerk y Latin Percussion.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Cajones Peruanos, Flamencos y Percusión Acústica`,
    description:
      "Encuentra el cajón o instrumento de percusión ideal según tu estilo, nivel y presupuesto y consulta análisis técnicos reales en Amazon España y USA/Latam.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Qué diferencia real existe entre un cajón peruano y un cajón flamenco?",
    a: "El cajón peruano tradicional se construye exclusivamente en madera sin elementos metálicos internos, ofreciendo un grave profundo y un agudo seco y maderoso ideal para festejo, landó y música criolla. El cajón flamenco incorpora cuerdas de guitarra en V o bordoneras de caja contra la tapa delantera para producir el chasquido metálico brillante característico del flamenco y el pop acústico.",
  },
  {
    q: "¿Qué cajón conviene más para empezar desde cero: Meinl, Schlagwerk o J. Leiva?",
    a: "Si buscas presupuesto contenido para pop acústico y práctica general, el Meinl Headliner MCAJ100BK-MA o el Meinl Snarecraft SC100AB son muy fiables. Si quieres auténtico sonido flamenco español con afinación exterior sin herramientas, el J. Leiva New Zoco 2.0 destaca en calidad-precio. Si deseas alternar entre sonido peruano y flamenco en un segundo, el Schlagwerk 2inOne CP404 o el Sela Varios son los referentes.",
  },
  {
    q: "¿Necesito un cajón electroacústico o conviene más un cajón acústico con micrófono?",
    a: "Para estudio y escenarios con mesa de mezclas profesional, un cajón acústico de buena madera microfoneado (por ejemplo con un Shure Beta 91A o Behringer BA 19A interno y un SM57 frontal) entrega un timbre más natural. Un cajón electroacústico con pastilla integrada o un híbrido como el Roland EC-10 gana en rapidez de montaje en bares pequeños, calle o iglesias sin técnico de sonido.",
  },
  {
    q: "¿Se puede usar un pedal de batería normal para tocar un cajón?",
    a: "No se recomienda usar una maza dura de fieltro o plástico de batería directamente sobre la tapa de abedul de 3 mm porque puede astillarla y además queda incómodo sin un sistema de acople. Los pedales específicos para cajón como el Schlagwerk CAP100 o el LP1500 usan una placa de sujeción y una maza blanda de espuma diseñada para imitar la palma de la mano sin dañar la madera.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: LEGAL_OWNER.shortName,
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Ravel-Style Pinned Scroll-Scrubbed Percussion Film (700svh) + Fixed Acoustic Rail */}
      <RavelCajonScrollFilm />

      {/* 2. Ravel-Style 2-Row Showcase + Self-Drawing Continuous Crimson Acoustic Cord */}
      <RavelCajonShowcaseSection />

      {/* 3. Interactive Cajon & Percussion Recommender */}
      <CajonRecommender publishedSlugs={publishedSlugs} />

      {/* 3b. Live Amazon ES/US Flagship Percussion Showcase */}
      <AmazonHomeShowcase publishedSlugs={publishedSlugs} />

      {/* 4. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="relative z-10 scroll-mt-24 bg-[#ece0d8] py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-[#c8101a] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                  Rankings y Modelos Estrella · Selección Visual
                </span>
                <h2 className="ravel-h mt-4 text-4xl sm:text-6xl">
                  Comparativas con foto real.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#100d0c]/80">
                  Los 20 análisis comerciales clave de nuestra guía: rankings pilares y pruebas
                  técnicas de los cajones, bongós, congas, pedales y micrófonos más valorados de
                  Meinl, Schlagwerk, Latin Percussion, La Rosa, J. Leiva, De Gregorio y Roland.
                </p>
              </div>
              <Link href="/guias/" className="more">
                Ver catálogo completo ({published.length} activas)
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  data-reveal
                  className="group flex flex-col overflow-hidden rounded-[1.5rem] border border-[#100d0c]/12 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/55 hover:shadow-xl"
                >
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#e0d4ce]">
                    <img
                      src={art.image!}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 840}
                      height={art.imageHeight || 560}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <span className="inline-flex rounded-full bg-[#c8101a]/10 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#c8101a]">
                        {art.transactionalSubtype
                          ? SUBTYPE_LABELS[art.transactionalSubtype]
                          : "Ranking"}
                      </span>
                      <h3 className="mt-2.5 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                        {art.title}
                      </h3>
                    </div>
                    <p className="mt-3 font-mono text-[11px] font-bold text-[#100d0c]/60 group-hover:text-[#c8101a]">
                      Leer análisis →
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. 8 Thematic Clusters Silo Hub Grid */}
      <section
        id="categorias"
        className="relative z-10 scroll-mt-24 border-t border-[#100d0c]/12 bg-[#f5ebe4] py-16 sm:py-24"
      >
        <div className="wrap">
          <div className="max-w-3xl">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#0a2a9c]">
              Arquitectura Temática · 8 Especialidades
            </span>
            <h2 className="ravel-h mt-3 text-4xl sm:text-6xl">
              Explora por categoría.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                data-reveal
                className="group flex flex-col justify-between rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#c8101a]/50 hover:shadow-lg"
              >
                <div>
                  <span
                    className="inline-flex rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase text-white"
                    style={{ backgroundColor: c.accent }}
                  >
                    {c.badge}
                  </span>
                  <h3 className="mt-4 text-xl font-black tracking-tight text-[#100d0c] group-hover:text-[#c8101a]">
                    {c.shortName}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#100d0c]/75">
                    {c.description}
                  </p>
                </div>
                <p className="mt-5 font-mono text-xs font-bold text-[#100d0c]/70 group-hover:text-[#c8101a]">
                  {countByCluster.get(c.id) || 0} guías activas →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Informational Guides (Technique, Rhythms, Tuning & Maintenance) */}
      {featuredInfos.length > 0 && (
        <section className="relative z-10 border-t border-[#100d0c]/12 bg-[#ece0d8] py-16 sm:py-24">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="max-w-2xl">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#7a4a00]">
                  Aprendizaje, Ritmos y Mantenimiento
                </span>
                <h2 className="ravel-h mt-3 text-4xl sm:text-5xl">
                  Domina el compás y la afinación.
                </h2>
              </div>
              <Link href="/guias/" className="more">
                Todas las guías técnicas
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  data-reveal
                  className="group flex flex-col justify-between rounded-[1.5rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0a2a9c]/50 hover:shadow-md"
                >
                  <div>
                    <span className="font-mono text-[10px] font-bold uppercase text-[#0a2a9c]">
                      Guía Técnica · {art.readTime}
                    </span>
                    <h3 className="mt-2.5 text-base font-black leading-snug text-[#100d0c] group-hover:text-[#c8101a]">
                      {art.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#100d0c]/75">
                      {art.metaDescription}
                    </p>
                  </div>
                  <p className="mt-4 font-mono text-[11px] font-bold text-[#100d0c] group-hover:text-[#c8101a]">
                    Leer guía →
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. E-E-A-T Methodology & Home FAQs */}
      <section className="relative z-10 border-t border-[#100d0c]/12 bg-[#f5ebe4] py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
              Metodología y Preguntas Clave
            </span>
            <h2 className="ravel-h text-4xl sm:text-5xl">
              Criterio real de luthier y escenario.
            </h2>
            <p className="text-sm leading-relaxed text-[#100d0c]/80">
              En <strong>{SITE_DOMAIN}</strong> evaluamos cada instrumento por su madera real
              (abedul báltico, haya, roble de Siam, cedro o MDF), sensibilidad en golpes suaves,
              separación entre grave y chasquido y disponibilidad real en Amazon España y
              USA/Latinoamérica.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/sobre-nosotros/" className="more">
                Cómo evaluamos
              </Link>
              <Link href="/carlos-eden-lingan-borja/" className="more">
                Sobre el propietario
              </Link>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {HOME_FAQS.map((faq, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group rounded-2xl border border-[#100d0c]/12 bg-white p-5 transition-colors open:border-[#c8101a]/45"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-black text-[#100d0c]">
                  <span>{faq.q}</span>
                  <span className="text-[#c8101a] transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#100d0c]/82">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
