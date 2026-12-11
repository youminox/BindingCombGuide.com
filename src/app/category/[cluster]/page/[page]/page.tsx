import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryHubView from "@/components/CategoryHubView";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, INFO_PER_HUB_PAGE, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  const params: Array<{ cluster: string; page: string }> = [];
  for (const c of CLUSTERS) {
    const infoCount = getArticlesByCluster(c.id).filter((a) => a.type === "informational").length;
    const maxPages = Math.max(
      1,
      Math.ceil(Math.max(infoCount, c.informationalTarget) / INFO_PER_HUB_PAGE)
    );
    for (let p = 2; p <= maxPages; p++) {
      params.push({ cluster: c.id, page: String(p) });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId, page } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) return {};

  const canonical = `${SITE_URL}/category/${cluster.id}/page/${page}/`;
  return {
    title: `${cluster.name} — Guides Page ${page}`,
    description: `${cluster.description} Page ${page} of technical sizing and bindery guides.`,
    alternates: { canonical },
  };
}

export default async function ClusterPaginatedPage({
  params,
}: {
  params: Promise<{ cluster: string; page: string }>;
}) {
  const { cluster: clusterId, page } = await params;
  const cluster = getClusterById(clusterId);
  const pageNum = Number(page);
  if (!cluster || !Number.isInteger(pageNum) || pageNum < 2) notFound();

  const articles = getArticlesByCluster(cluster.id);
  return <CategoryHubView cluster={cluster} articles={articles} pageNum={pageNum} />;
}
