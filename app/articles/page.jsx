import { dictionary, locale } from "../../lib/i18n";
import { imageUrl, listPublic, site } from "../../lib/publicData";
import DirectoryFilters from "../../components/DirectoryFilters";
import PageHero from "../../components/PageHero";

export async function generateMetadata() {
  const t = await dictionary();
  return {
    title: t["articles.title"],
    description: t["articles.description"],
    alternates: { canonical: `${site}/articles` },
  };
}

export default async function Page() {
  const [{ rows, error }, t, language] = await Promise.all([
    listPublic("/articles"),
    dictionary(),
    locale(),
  ]);

  return (
    <>
      <PageHero
        variant="articles"
        eyebrow={t["articles.eyebrow"]}
        title={t["articles.title"]}
        description={t["articles.description"]}
        t={t}
      />
      <section className="wrap section">
        {error ? (
          <p role="alert">{t["articles.unavailable"]}</p>
        ) : (
          <DirectoryFilters
            kind="articles"
            language={language}
            t={t}
            rows={rows.map((article) => ({
              ...article,
              cover: imageUrl(article.image_url),
            }))}
          />
        )}
      </section>
    </>
  );
}
