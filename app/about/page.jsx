import { dictionary } from "../../lib/i18n";
import Link from "next/link";
import Cards from "../../components/Cards";
import Certificate from "../../components/Certificate";
import PageHero from "../../components/PageHero";

export async function generateMetadata() {
  const t = await dictionary();
  return { title: t["aboutp.title"], description: t["aboutp.text"] };
}

export default async function Page() {
  const t = await dictionary();

  return (
    <>
      <PageHero
        variant="about"
        eyebrow={`${t["nav.home"]} / ${t["nav.about"]}`}
        title={t["aboutp.title"]}
        description={t["aboutp.text"]}
        t={t}
      />
      <section className="wrap section">
        <h2>{t["about.title"]}</h2>
        <p>{t["about.p1"]}</p>
        <p>{t["about.p2"]}</p>
        <h2>{t["aboutp.howT"]}</h2>
        <Cards
          items={[1, 2, 3].map((index) => [
            t[`aboutp.s${index}t`],
            t[`aboutp.s${index}d`],
          ])}
        />
        <div className="split">
          <article>
            <h3>{t["aboutp.doHeading"]}</h3>
            {[1, 2, 3, 4].map((index) => (
              <p key={index}>✓ {t[`aboutp.do${index}`]}</p>
            ))}
          </article>
          <article>
            <h3>{t["aboutp.dontHeading"]}</h3>
            {[1, 2, 3, 4].map((index) => (
              <p key={index}>— {t[`aboutp.dont${index}`]}</p>
            ))}
          </article>
        </div>
        <h2>{t["aboutp.licT"]}</h2>
        <p>{t["cma.text"]}</p>
        <Certificate label={t["cma.btn"]} t={t} />
        <div className="actions">
          <Link className="btn" href="/register">
            {t["cta.btn"]}
          </Link>
        </div>
      </section>
    </>
  );
}
