import { nav } from "../lib/content";
import { policies, resources } from "../lib/siteContent";
import { listPublic, site } from "../lib/publicData";

export default async function sitemap() {
  const [articles, careers] = await Promise.all([
    listPublic("/articles"),
    listPublic("/careers"),
  ]);
  return [
    ...nav.map(([path]) => ({ url: site + path })),
    ...resources.map(([slug]) => ({ url: `${site}/${slug}` })),
    ...policies.map(([slug]) => ({ url: `${site}/${slug}` })),
    ...articles.rows.map((article) => ({
      url: `${site}/articles/${article.slug}`,
      lastModified: article.updated_at,
    })),
    ...careers.rows.map((career) => ({
      url: `${site}/careers/${career.id}`,
      lastModified: career.posted,
    })),
  ];
}
