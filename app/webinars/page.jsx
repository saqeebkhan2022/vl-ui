import { dictionary, locale } from "../../lib/i18n";
import { listPublic, safeLink, site } from "../../lib/publicData";
import PageHero from "../../components/PageHero";

export async function generateMetadata() {
  const t = await dictionary();
  return {
    title: t["webinars.pageTitle"],
    description: t["webinars.pageDescription"],
    alternates: { canonical: `${site}/webinars` },
  };
}

export default async function Page() {
  const [{ rows, error }, t, language] = await Promise.all([
    listPublic("/webinars"),
    dictionary(),
    locale(),
  ]);
  const upcoming = rows.filter(
    (webinar) => new Date(webinar.scheduled_at) >= new Date()
  );
  const dateLocale =
    language === "ar" ? "ar" : language === "hi" ? "hi-IN" : "en-GB";

  return (
    <>
      <PageHero
        variant="webinars"
        title={t["webinars.pageTitle"]}
        description={t["webinars.pageDescription"]}
        t={t}
      />
      <section className="wrap section">
        <div className="joblist">
          {upcoming.map((webinar) => {
            const href = safeLink(webinar.link);
            return (
              <article key={webinar.id}>
                <div>
                  <h3>{webinar.title}</h3>
                  <p>
                    {new Date(webinar.scheduled_at).toLocaleString(dateLocale, {
                      timeZone: "Asia/Dubai",
                    })}{" "}
                    {t["tc.gst"]}
                  </p>
                </div>
                {href && (
                  <a
                    className="btn"
                    href={href}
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
        {!upcoming.length && (
          <p>
            {error ? t["webinars.unavailable"] : t["webinars.noUpcoming"]}
          </p>
        )}
      </section>
    </>
  );
}
