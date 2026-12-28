import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio | ${SITE_DOMAIN}`,
  description: `Índice HTML rastreable con todas las secciones, categorías y guías activas de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();

  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap space-y-10">
        <header className="rounded-[2.25rem] bg-[#100d0c] p-8 text-[#ece0d8] sm:p-11">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
            Índice HTML Completo
          </span>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-5xl">
            Mapa del Sitio — {SITE_DOMAIN}
          </h1>
          <p className="mt-3 text-sm text-[#ece0d8]/80">
            Acceso directo a las secciones principales, los 8 clusters temáticos y las{" "}
            <strong>{published.length}</strong> publicaciones activas actualmente.
          </p>
        </header>

        <div className="rounded-[2rem] border border-[#100d0c]/12 bg-white p-7">
          <h2 className="text-xl font-black text-[#100d0c]">Secciones Principales</h2>
          <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2 md:grid-cols-3">
            <li><Link href="/" className="font-bold text-[#c8101a] hover:underline">Inicio ({SITE_DOMAIN})</Link></li>
            <li><Link href="/recomendador/" className="font-bold text-[#100d0c] hover:text-[#c8101a]">Recomendador Interactivo</Link></li>
            <li><Link href="/guias/" className="font-bold text-[#100d0c] hover:text-[#c8101a]">Todas las Guías y Comparativas</Link></li>
            <li><Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#100d0c] hover:text-[#c8101a]">Propietario: CARLOS EDEN LINGAN BORJA</Link></li>
            <li><Link href="/sobre-nosotros/" className="font-bold text-[#100d0c] hover:text-[#c8101a]">Sobre Nosotros y Metodología</Link></li>
            <li><Link href="/aviso-afiliados-amazon/" className="font-bold text-[#100d0c] hover:text-[#c8101a]">Aviso de Afiliados de Amazon</Link></li>
            <li><Link href="/politica-de-privacidad/" className="font-bold text-[#100d0c] hover:text-[#c8101a]">Política de Privacidad</Link></li>
            <li><Link href="/terminos-y-condiciones/" className="font-bold text-[#100d0c] hover:text-[#c8101a]">Términos y Condiciones</Link></li>
            <li><Link href="/aviso-legal/" className="font-bold text-[#100d0c] hover:text-[#c8101a]">Aviso Legal y Contacto</Link></li>
          </ul>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {CLUSTERS.map((c) => {
            const list = published.filter((a) => a.cluster === c.id);
            return (
              <div
                key={c.id}
                className="rounded-[1.75rem] border border-[#100d0c]/12 bg-white p-6"
              >
                <Link
                  href={`/categoria/${c.id}/`}
                  className="text-lg font-black text-[#100d0c] hover:text-[#c8101a]"
                >
                  {c.name} ({list.length})
                </Link>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {list.map((art) => (
                    <li key={art.slug}>
                      <Link
                        href={`/${art.slug}/`}
                        className="text-[#100d0c]/80 hover:text-[#c8101a] hover:underline"
                      >
                        {art.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
