import Link from "next/link";
import MarketTicker from "./MarketTicker";
import MarketCanvas from "./MarketCanvas";

export default function MarketHero({ t, language }) {
  return (
    <>
      <MarketTicker t={t} language={language} />
      <section className="marketHero" aria-label={t["hero.accessible"]}>
        <MarketCanvas />
        <span className="chart-disclaimer">{t["hero.animation"]}</span>
        <div className="marketshade" />
        <div className="wrap marketcopy">
          <div className="herotag">● {t["hero.eyebrow"]}</div>
          <h1>
            <span>{t["hero.titleLine1"]}</span>
            <em>{t["hero.titleLine2"]}</em>
          </h1>
          <p>{t["hero.text"]}</p>
          <div className="actions">
            <Link className="btn" href="/register">
              {t["nav.start"]} →
            </Link>
            <Link className="outline" href="/about">
              {t["nav.about"]}
            </Link>
          </div>
          <div className="heroproofs">
            <span>✓ {t["hero.proof.1"]}</span>
            <span>✓ {t["hero.proof.2"]}</span>
            <span>✓ {t["hero.proof.3"]}</span>
          </div>
        </div>
        <a className="scrollcue" href="#overview" aria-label={t["common.explore"]}>
          ↓
        </a>
      </section>
    </>
  );
}
