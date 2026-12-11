import { notFound } from "next/navigation";
import Link from "next/link";
import { getPublic, imageUrl, plain, site } from "../../../lib/publicData";
import PageHero from "../../../components/PageHero";
import SourceImage from "../../../components/SourceImage";
import sanitizeHtml from "sanitize-html";
import { cache } from "react";
import { dictionary, locale } from "../../../lib/i18n";

const get = cache((slug) =>
  getPublic("/articles/" + encodeURIComponent(slug))
);

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const [article, t] = await Promise.all([get(slug), dictionary()]);
  if (!article) {
    return { title: t["articles.notFound"], robots: { index: false } };
  }

  const description =
    plain(article.description) || plain(article.body).slice(0, 155);
  const url = `${site}/articles/${article.slug}`;
  const cover = imageUrl(article.image_url);

  return {
    title: article.title,
    description,
    keywords: article.tags,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: article.title,
      description,
      url,
      modifiedTime: article.updated_at,
      images: cover ? [cover] : undefined,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const [article, t, language] = await Promise.all([
    get(slug),
    dictionary(),
    locale(),
  ]);
  if (!article) notFound();

  const description =
    plain(article.description) || plain(article.body).slice(0, 155);
  const cover = imageUrl(article.image_url);
  const dateLocale =
    language === "ar" ? "ar" : language === "hi" ? "hi-IN" : "en-GB";
  const updatedAt = new Date(article.updated_at).toLocaleDateString(dateLocale);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description,
    dateModified: article.updated_at,
    inLanguage: article.language,
    mainEntityOfPage: `${site}/articles/${article.slug}`,
    author: { "@type": "Organization", name: "Victory Line" },
    ...(cover ? { image: cover } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        variant={`article-${article.slug}`}
        eyebrow={`${updatedAt}${article.created_by_name ? ` · ${article.created_by_name}` : ""}`}
        title={article.title}
        description={description}
        artwork={cover ? <SourceImage src={cover} alt={article.title} /> : null}
        t={t}
      >
        <Link href="/articles" className="textlink">
          ← {t["articles.all"]}
        </Link>
      </PageHero>
      <article
        lang={article.language}
        dir={article.language === "ar" ? "rtl" : "ltr"}
        className="wrap section articlebody article-copy"
      >
        <div className="taglist">
          {(article.tags || []).map((tag) => (
            <span key={tag}>#{tag}</span>
          ))}
        </div>
        {article.body_format === "html" ? (
          <div
            className="rich-content"
            dangerouslySetInnerHTML={{
              __html: sanitizeHtml(article.body, {
                allowedTags: [
                  "p",
                  "br",
                  "h1",
                  "h2",
                  "h3",
                  "h4",
                  "strong",
                  "b",
                  "em",
                  "i",
                  "u",
                  "s",
                  "blockquote",
                  "ul",
                  "ol",
                  "li",
                  "a",
                  "pre",
                  "code",
                  "span",
                ],
                allowedAttributes: {
                  a: ["href", "title"],
                  li: ["data-list"],
                  span: ["class"],
                  p: ["class"],
                },
                allowedSchemes: ["http", "https", "mailto"],
              }),
            }}
          />
        ) : (
          String(article.body || "")
            .split(/\n\s*\n/)
            .map((paragraph, index) => (
              <p key={index} style={{ whiteSpace: "pre-line" }}>
                {paragraph}
              </p>
            ))
        )}
      </article>
    </>
  );
}
