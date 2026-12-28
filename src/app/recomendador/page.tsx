import type { Metadata } from "next";
import CajonRecommender from "@/components/CajonRecommender";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Recomendador Interactivo de Cajones y Percusión | ${SITE_DOMAIN}`,
  description:
    "Elige tu cajón peruano, flamenco, electroacústico, bongó, conga o pedal ideal según estilo musical, experiencia, tipo de sonido y presupuesto en Amazon.",
  alternates: { canonical: `${SITE_URL}/recomendador/` },
};

export default function RecommenderPage() {
  const publishedSlugs = getPublishedArticleIndex().map((a) => a.slug);

  return (
    <div className="pt-20">
      <CajonRecommender publishedSlugs={publishedSlugs} />
    </div>
  );
}
