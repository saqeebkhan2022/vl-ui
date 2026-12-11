import { dictionary } from "../../lib/i18n";
import Calculators from "../../components/Calculators";
import Cards from "../../components/Cards";
import PageHero from "../../components/PageHero";
import { site } from "../../lib/publicData";

export async function generateMetadata() {
  const t = await dictionary();
  return {
    title: t["tc.eyebrow"],
    description: t["tc.pageText"],
    alternates: { canonical: `${site}/traders` },
  };
}

export default async function Page() {
  const t = await dictionary();

  return (
    <>
      <PageHero
        variant="traders"
        eyebrow={`${t["nav.home"]} / ${t["nav.traders"]}`}
        title={t["tc.eyebrow"]}
        description={t["tc.pageText"]}
        t={t}
      />
      <section className="wrap section">
        <h2>{t["tc.calc"]}</h2>
        <Calculators t={t} />
        <p>{t["tc.calcNote"]}</p>
        <Cards
          items={["cal", "dl", "web"].map((key) => [
            t[`tc.${key}`],
            t[`tc.${key}D`],
          ])}
        />
        <p>{t["tc.approvedContentNotice"]}</p>
      </section>
    </>
  );
}
