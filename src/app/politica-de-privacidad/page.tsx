import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad | ${SITE_DOMAIN}`,
  description: `Política de privacidad, uso de cookies, Google AdSense, Amazon Afiliados y protección de datos de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PrivacidadPage() {
  return (
    <section className="pb-24 pt-28 sm:pt-32">
      <div className="wrap max-w-4xl">
        <div className="space-y-5 rounded-[2rem] border border-[#100d0c]/12 bg-white p-5 shadow-sm sm:p-11 break-words">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#c8101a]">
          Protección de Datos
        </span>
        <h1 className="text-3xl font-black tracking-tight text-[#100d0c] sm:text-4xl">
          Política de Privacidad de {SITE_DOMAIN}
        </h1>
        <p className="text-[15.5px] leading-relaxed text-[#100d0c]/85">
          El responsable del sitio web <strong>{SITE_DOMAIN}</strong> es{" "}
          <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#c8101a] underline">
            {LEGAL_OWNER.name}
          </Link>
          , domiciliado en {LEGAL_OWNER.address}, con correo electrónico de contacto{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
        <h2 className="pt-2 text-xl font-black text-[#100d0c]">1. Datos recopilados y finalidad</h2>
        <p className="text-[15.5px] leading-relaxed text-[#100d0c]/85">
          {SITE_DOMAIN} no requiere registro de cuenta para leer nuestras guías ni para usar el
          recomendador interactivo. Únicamente guardamos en el almacenamiento local de tu navegador
          tu preferencia de tienda Amazon (España o USA/Latinoamérica) y, si decides utilizar el
          chat de asesoría de percusión, almacenamos de forma anónima la conversación para ofrecerte
          respuesta técnica y mejorar el servicio.
        </p>
        <h2 className="pt-2 text-xl font-black text-[#100d0c]">
          2. Google AdSense y Cookies de Terceros
        </h2>
        <p className="text-[15.5px] leading-relaxed text-[#100d0c]/85">
          Este sitio puede mostrar anuncios gestionados por Google AdSense. Proveedores externos,
          incluido Google, utilizan cookies para mostrar anuncios relevantes según visitas previas a
          este u otros sitios web. Puedes gestionar o desactivar la publicidad personalizada en la
          configuración de anuncios de Google o desde las preferencias de cookies de tu navegador.
        </p>
        <h2 className="pt-2 text-xl font-black text-[#100d0c]">3. Enlaces hacia Amazon</h2>
        <p className="text-[15.5px] leading-relaxed text-[#100d0c]/85">
          Al hacer clic en enlaces hacia Amazon.es o Amazon.com abandonas {SITE_DOMAIN} y aplican
          las políticas de privacidad y cookies de Amazon.
        </p>
        <h2 className="pt-2 text-xl font-black text-[#100d0c]">4. Derechos del usuario</h2>
        <p className="text-[15.5px] leading-relaxed text-[#100d0c]/85">
          Puedes ejercer tus derechos de acceso, rectificación o supresión escribiendo en cualquier
          momento a{" "}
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
