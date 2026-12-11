import { dictionary, locale } from "../../lib/i18n";
import { listPublic, site } from "../../lib/publicData";
import DirectoryFilters from "../../components/DirectoryFilters";
import PageHero from "../../components/PageHero";

export async function generateMetadata() {
  const t = await dictionary();
  return {
    title: t["car.title"],
    description: t["car.pageDescription"],
    alternates: { canonical: `${site}/careers` },
  };
}

export default async function Page() {
  const [{ rows, error }, t, language] = await Promise.all([
    listPublic("/careers"),
    dictionary(),
    locale(),
  ]);

  return (
    <>
      <PageHero
        variant="careers"
        eyebrow={t["car.eyebrow"]}
        title={t["car.title"]}
        description={t["car.pageDescription"]}
        t={t}
      />
      <section className="wrap section">
        <h2>{t["car.openPositions"]}</h2>
        {error ? (
          <p role="alert">{t["car.unavailable"]}</p>
        ) : (
          <DirectoryFilters
            rows={rows}
            kind="careers"
            language={language}
            t={t}
          />
        )}
      </section>
    </>
  );
}
