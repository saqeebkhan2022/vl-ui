import Link from "next/link";
import { plain } from "../lib/publicData";
import AIArtwork from "./AIArtwork";
import SourceImage from "./SourceImage";

function dateLocale(language) {
  return language === "ar" ? "ar" : language === "hi" ? "hi-IN" : "en-GB";
}

export default function ArticleCards({
  rows,
  className = "",
  t,
  language = "en",
}) {
  return (
    <div className={`cards editorial-grid ${className}`.trim()}>
      {rows.map((article) => (
        <article key={article.id}>
          <Link
            className="article-cover"
            href={`/articles/${article.slug}`}
            aria-label={`${t["articles.read"]} ${article.title}`}
          >
            {article.cover ? (
              <SourceImage src={article.cover} alt={article.title} />
            ) : (
              <AIArtwork
                variant={`article-${article.slug}`}
                title={article.title}
                className="article-cover-art"
                labels={t}
              />
            )}
          </Link>
          <div className="editorial-body">
            <small>
              {new Date(article.updated_at).toLocaleDateString(
                dateLocale(language)
              )} ·{" "}
              {article.language?.toUpperCase()}
              {article.created_by_name ? ` · ${article.created_by_name}` : ""}
            </small>
            <h3>
              <Link href={`/articles/${article.slug}`}>{article.title}</Link>
            </h3>
            {article.description && (
              <p>
                {plain(article.description).length > 155
                  ? `${plain(article.description)
                      .slice(0, 152)
                      .replace(/\s+\S*$/, "")}…`
                  : plain(article.description)}
              </p>
            )}
            <div className="taglist">
              {(article.tags || []).slice(0, 3).map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>
            <Link className="textlink" href={`/articles/${article.slug}`}>
              {t["articles.read"]} →
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
