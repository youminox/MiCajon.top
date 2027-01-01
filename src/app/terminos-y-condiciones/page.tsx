import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones | ${SITE_DOMAIN}`,
  description: `Condiciones de uso, propiedad intelectual y responsabilidad editorial de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-5 rounded-[2rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm sm:p-11 break-words">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Condiciones de Uso
        </span>
        <h1 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-4xl">
          Términos y Condiciones de {SITE_DOMAIN}
        </h1>
        <p className="text-[15.5px] leading-relaxed text-[#100d0c]/85">
          El acceso y uso del sitio web <strong>{SITE_DOMAIN}</strong>, propiedad de{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.name}
          </Link>{" "}
          ({LEGAL_OWNER.address}, contacto:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
            {LEGAL_OWNER.email}
          </a>
          ), implica la aceptación de las presentes condiciones.
        </p>
        <h2 className="pt-2 text-xl font-black text-[#100d0c]">1. Carácter informativo</h2>
        <p className="text-[15.5px] leading-relaxed text-[#100d0c]/85">
          Todos los artículos, tablas comparativas, recomendaciones interactivas y guías técnicas de
          ritmos, afinación y mantenimiento se ofrecen con carácter informativo y educativo.
          {SITE_DOMAIN} no vende instrumentos directamente ni gestiona envíos, devoluciones o
          garantías de terceros como Amazon.
        </p>
        <h2 className="pt-2 text-xl font-black text-[#100d0c]">2. Propiedad intelectual</h2>
        <p className="text-[15.5px] leading-relaxed text-[#100d0c]/85">
          Los textos, diseño, estructura, tablas editoriales y código fuente de {SITE_DOMAIN} están
          protegidos por derechos de propiedad intelectual. Las marcas comerciales citadas (Meinl,
          Schlagwerk, Latin Percussion, La Rosa, J. Leiva, De Gregorio, Sela, Roland, Shure, entre
          otras) pertenecen exclusivamente a sus respectivos titulares y se mencionan con fines
          informativos y comparativos.
        </p>
        <h2 className="pt-2 text-xl font-black text-[#100d0c]">3. Contacto</h2>
        <p className="text-[15.5px] leading-relaxed text-[#100d0c]/85">
          Para cualquier consulta sobre estos términos, escríbenos a{" "}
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
