import clauses from "../../lib/agreement.json";
import { dictionary } from "../../lib/i18n";
import AIArtwork from "../../components/AIArtwork";

export async function generateMetadata() {
  const t = await dictionary();
  return {
    title: t["agreement.title"],
    robots: { index: false, follow: false },
  };
}

export default async function Page() {
  const t = await dictionary();

  return (
    <article className="wrap section agreement">
      <div className="agreement-art-layout">
        <div>
          <h1>{t["agreement.title"]}</h1>
          <a
            className="btn"
            href={`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api"}/registration/agreement/pdf`}
          >
            {t["agreement.download"]}
          </a>
        </div>
        <AIArtwork
          variant="agreement"
          title={t["agreement.artTitle"]}
          labels={t}
        />
      </div>
      <p className="notice">{t["agreement.notice"]}</p>
      {clauses.map((clause, index) =>
        clause.heading ? (
          <h3 key={index}>{clause.text}</h3>
        ) : (
          <p key={index}>{clause.text}</p>
        )
      )}
    </article>
  );
}
