import type { Metadata } from "next";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Cajones y Percusión | ${SITE_DOMAIN}`,
  description:
    "Explora todas las comparativas de cajones peruanos, flamencos, bongós, congas, pedales, micrófonos y guías de aprendizaje activas en MiCajon.top.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function AllGuidesPage() {
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });

  return (
    <ClusterHubView
      title="Todas las Guías y Comparativas"
      badge="Archivo Editorial Activo"
      description="Catálogo completo de rankings, reseñas de modelos reales de Amazon y guías técnicas de ritmos, afinación y mantenimiento activas actualmente."
      articles={articles}
      currentPage={1}
      basePath="/guias"
    />
  );
}
