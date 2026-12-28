import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  return {
    title: `Guías y Comparativas — Página ${pageNum} | ${SITE_DOMAIN}`,
    description:
      "Archivo paginado de comparativas de cajones peruanos, flamencos, bongós, congas, pedales y guías de percusión.",
    alternates: {
      canonical:
        pageNum === 1 ? `${SITE_URL}/guias/` : `${SITE_URL}/guias/pagina/${pageNum}/`,
    },
  };
}

export default async function AllGuidesPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = parseInt(page, 10);
  const articles = getPublishedArticleIndex().sort((a, b) => {
    if (a.requiresImage !== b.requiresImage) return a.requiresImage ? -1 : 1;
    return b.releaseAt.localeCompare(a.releaseAt);
  });
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isFinite(pageNum) || pageNum < 1 || pageNum > totalPages) notFound();

  return (
    <ClusterHubView
      title="Todas las Guías y Comparativas"
      badge="Archivo Editorial Activo"
      description="Catálogo completo de rankings, reseñas de modelos reales de Amazon y guías técnicas de ritmos, afinación y mantenimiento activas actualmente."
      articles={articles}
      currentPage={pageNum}
      basePath="/guias"
    />
  );
}
