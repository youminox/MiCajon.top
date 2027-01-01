import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon | ${SITE_DOMAIN}`,
  description: `Declaración transparente de participación en el Programa de Afiliados de Amazon España y Amazon Estados Unidos en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-6 rounded-[2rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm sm:p-11 break-words">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Transparencia Comercial
        </span>
        <h1 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-4xl">
          Aviso de Afiliados de Amazon — {SITE_DOMAIN}
        </h1>
        <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
          <strong>En calidad de Afiliado de Amazon, {SITE_DOMAIN} obtiene ingresos por las compras
          adscritas que cumplen los requisitos aplicables.</strong>
        </p>
        <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
          {SITE_DOMAIN}, sitio web propiedad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.name}
          </Link>{" "}
          (domiciliado en {LEGAL_OWNER.address}, correo{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
            {LEGAL_OWNER.email}
          </a>
          ), participa en el Programa de Afiliados de Amazon EU (Amazon.es) y en Amazon Services
          LLC Associates Program (Amazon.com), programas de publicidad diseñados para ofrecer a los
          sitios web un modo de obtener comisiones mediante enlaces verificados hacia Amazon.es y
          Amazon.com.
        </p>
        <h2 className="pt-2 text-xl font-black text-[#100d0c]">¿Tiene algún coste para ti?</h2>
        <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
          No. Comprar un cajón, bongó, conga, pedal, micrófono o accesorio mediante nuestros enlaces
          mantiene exactamente el mismo precio que ofrece Amazon al público. Las comisiones ayudan a
          sostener el desarrollo gratuito del recomendador interactivo, las guías de aprendizaje y
          las comparativas de {SITE_DOMAIN}.
        </p>
        <h2 className="pt-2 text-xl font-black text-[#100d0c]">Precios y disponibilidad</h2>
        <p className="text-[16px] leading-relaxed text-[#100d0c]/85">
          Los precios orientativos indicados en nuestras tablas y análisis pueden variar en
          cualquier momento en Amazon. El precio y la disponibilidad vigentes siempre son los
          mostrados directamente en la ficha oficial de Amazon al momento de la compra.
        </p>
      </div>
      </div>
    </section>
  );
}
