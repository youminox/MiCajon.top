import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ClusterHubView from "@/components/ClusterHubView";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { getClusterById, ITEMS_PER_HUB_PAGE, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster, page } = await params;
  const meta = getClusterById(cluster);
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  if (!meta) return { title: "Categoría no encontrada" };
  return {
    title: `${meta.name} — Página ${pageNum} | ${SITE_DOMAIN}`,
    description: meta.description,
    alternates: {
      canonical:
        pageNum === 1
          ? `${SITE_URL}/categoria/${meta.id}/`
          : `${SITE_URL}/categoria/${meta.id}/pagina/${pageNum}/`,
    },
  };
}

export default async function ClusterHubPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster, page } = await params;
  const meta = getClusterById(cluster);
  if (!meta) notFound();

  const pageNum = parseInt(page, 10);
  const articles = getPublishedArticlesByCluster(meta.id);
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isFinite(pageNum) || pageNum < 1 || pageNum > totalPages) notFound();

  return (
    <ClusterHubView
      title={meta.name}
      badge={meta.badge}
      description={meta.description}
      articles={articles}
      currentPage={pageNum}
      basePath={`/categoria/${meta.id}`}
    />
  );
}
