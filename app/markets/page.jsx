import { dictionary, locale } from "../../lib/i18n";
import MarketTable from "../../components/MarketTable";
import PageHero from "../../components/PageHero";
import { site } from "../../lib/publicData";

export async function generateMetadata() {
  const t = await dictionary();
  return {
    title: t["mk.pageTitle"],
    description: t["mk.pageText"],
    alternates: { canonical: `${site}/markets` },
  };
}

export default async function Page() {
  const [t, language] = await Promise.all([dictionary(), locale()]);

  return (
    <>
      <PageHero
        variant="markets"
        eyebrow={`${t["nav.home"]} / ${t["nav.markets"]}`}
        title={t["mk.pageTitle"]}
        description={t["mk.pageText"]}
        t={t}
      />
      <section className="wrap section">
        <h2>{t["mk.title"]}</h2>
        <MarketTable t={t} language={language} />
      </section>
    </>
  );
}
