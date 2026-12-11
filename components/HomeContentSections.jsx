import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import ArticleCards from "./ArticleCards";
import { imageUrl, plain, safeLink } from "../lib/publicData";

const webinarPreviewCount = 4;
const articlePreviewCount = 6;

function timestamp(value) {
  const parsed = Date.parse(value || "");
  return Number.isFinite(parsed) ? parsed : 0;
}

function displayDate(value, language) {
  const locale =
    language === "ar" ? "ar" : language === "hi" ? "hi-IN" : "en-GB";
  return new Date(value).toLocaleString(locale, { timeZone: "Asia/Dubai" });
}

export default function HomeContentSections({
  articlesResult,
  webinarsResult,
  language,
  t,
}) {
  const now = Date.now();
  const webinars = webinarsResult.rows
    .map((webinar) => ({
      ...webinar,
      scheduledTime: timestamp(webinar.scheduled_at),
    }))
    .filter((webinar) => webinar.scheduledTime >= now && webinar.scheduledTime > 0)
    .sort((a, b) => a.scheduledTime - b.scheduledTime)
    .slice(0, webinarPreviewCount);
  const articles = articlesResult.rows
    .filter((article) => article.language === language)
    .slice()
    .sort(
      (a, b) =>
        timestamp(b.updated_at || b.created_at) -
        timestamp(a.updated_at || a.created_at)
    )
    .slice(0, articlePreviewCount)
    .map((article) => ({
      ...article,
      cover: imageUrl(article.image_url),
    }));

  return (
    <>
      <section className="section">
        <div className="wrap" data-reveal="left">
          <div className="home-preview-heading">
            <div>
              <div className="eyebrow">{t["webinars.eyebrow"]}</div>
              <h2 className="home-preview-title">{t["webinars.title"]}</h2>
            </div>
            <Link className="home-view-all" href="/webinars">
              {t["webinars.all"]} <ArrowRight size={17} />
            </Link>
          </div>
          {webinarsResult.error ? (
            <p role="alert" className="home-preview-message">
              {t["webinars.unavailable"]}
            </p>
          ) : webinars.length ? (
            <div className="home-webinar-grid">
              {webinars.map((webinar) => {
                const joinLink = safeLink(webinar.link);
                return (
                  <article className="home-webinar-card" key={webinar.id}>
                    <div className="home-webinar-date">
                      <CalendarDays size={18} aria-hidden="true" />
                      <time dateTime={webinar.scheduled_at}>
                        {displayDate(webinar.scheduled_at, language)} GST
                      </time>
                    </div>
                    <h3>{webinar.title}</h3>
                    {webinar.description && (
                      <p>{plain(webinar.description).slice(0, 150)}</p>
                    )}
                    {joinLink && (
                      <a
                        className="textlink"
                        href={joinLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {t["webinars.join"]} ↗
                      </a>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="home-preview-message">{t["webinars.none"]}</p>
          )}
        </div>
      </section>

      <section className="bg-[#f6f9fc]!">
        <div className="wrap section" data-reveal="right">
          <div className="home-preview-heading">
            <div>
              <div className="eyebrow">{t["articles.latestEyebrow"]}</div>
              <h2 className="home-preview-title">{t["articles.latestTitle"]}</h2>
            </div>
            <Link className="home-view-all" href="/articles">
              {t["articles.viewAll"]} <ArrowRight size={17} />
            </Link>
          </div>
          {articlesResult.error ? (
            <p role="alert" className="home-preview-message">
              {t["articles.unavailable"]}
            </p>
          ) : articles.length ? (
            <ArticleCards
              rows={articles}
              className="home-article-grid"
              t={t}
              language={language}
            />
          ) : (
            <p className="home-preview-message">{t["articles.none"]}</p>
          )}
        </div>
      </section>
    </>
  );
}
