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

function displayDate(value) {
  return new Date(value).toLocaleString("en-GB", { timeZone: "Asia/Dubai" });
}

export default function HomeContentSections({
  articlesResult,
  webinarsResult,
  language,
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
              <div className="eyebrow">LEARN WITH OUR EXPERTS</div>
              <h2 className="home-preview-title">Upcoming Webinars</h2>
            </div>
            <Link className="home-view-all" href="/webinars">
              View all webinars <ArrowRight size={17} />
            </Link>
          </div>
          {webinarsResult.error ? (
            <p role="alert" className="home-preview-message">
              Webinars temporarily unavailable.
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
                        {displayDate(webinar.scheduled_at)} GST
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
                        Join webinar ↗
                      </a>
                    )}
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="home-preview-message">No upcoming webinars yet.</p>
          )}
        </div>
      </section>

      <section className="bg-[#f6f9fc]!">
        <div className="wrap section" data-reveal="right">
          <div className="home-preview-heading">
            <div>
              <div className="eyebrow">KNOWLEDGE & INSIGHTS</div>
              <h2 className="home-preview-title">Latest Articles</h2>
            </div>
            <Link className="home-view-all" href="/articles">
              View all articles <ArrowRight size={17} />
            </Link>
          </div>
          {articlesResult.error ? (
            <p role="alert" className="home-preview-message">
              Articles temporarily unavailable.
            </p>
          ) : articles.length ? (
            <ArticleCards rows={articles} className="home-article-grid" />
          ) : (
            <p className="home-preview-message">No articles available yet.</p>
          )}
        </div>
      </section>
    </>
  );
}
