import { cache } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import ApplicationForm from "../../../components/ApplicationForm";
import PageHero from "../../../components/PageHero";
import { getPublic, site } from "../../../lib/publicData";
import { dictionary, locale } from "../../../lib/i18n";

const get = cache((id) =>
  /^\d+$/.test(id) ? getPublic("/careers/" + id) : null
);

export async function generateMetadata({ params }) {
  const { id } = await params;
  const [job, t] = await Promise.all([get(id), dictionary()]);
  if (!job) return { title: t["car.notFound"], robots: { index: false } };

  const description = (job.summary || "").slice(0, 155);
  return {
    title: job.title + (job.location ? " – " + job.location : ""),
    description,
    alternates: { canonical: `${site}/careers/${id}` },
    openGraph: { title: job.title, description },
  };
}

export default async function Page({ params }) {
  const { id } = await params;
  const [job, t, language] = await Promise.all([
    get(id),
    dictionary(),
    locale(),
  ]);
  if (!job) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: (job.summary || "") + "\n" + (job.requirements || ""),
    employmentType: {
      "Full-time": "FULL_TIME",
      "Part-time": "PART_TIME",
      Contract: "CONTRACTOR",
      Internship: "INTERN",
    }[job.type],
    hiringOrganization: {
      "@type": "Organization",
      name: "Victory Line",
      sameAs: site,
    },
    ...(job.posted ? { datePosted: job.posted } : {}),
    ...(job.location
      ? {
          jobLocation: {
            "@type": "Place",
            address: {
              "@type": "PostalAddress",
              addressLocality: job.location,
              addressCountry: "AE",
            },
          },
        }
      : {}),
    ...(job.deadline
      ? { validThrough: job.deadline + "T23:59:59+04:00" }
      : {}),
    ...(job.workplace === "Remote"
      ? {
          jobLocationType: "TELECOMMUTE",
          applicantLocationRequirements: {
            "@type": "Country",
            name: "United Arab Emirates",
          },
        }
      : {}),
  };

  return (
    <>
      <PageHero
        variant={`career-${id}`}
        eyebrow={t["car.detailEyebrow"]}
        title={job.title}
        description={[job.location, job.dept, job.type]
          .filter(Boolean)
          .join(" · ")}
        t={t}
      >
        <div className="actions">
          <Link href="/careers" className="textlink">
            ← {t["car.allVacancies"]}
          </Link>
          <a className="btn" href="#apply">
            {t["car.apply"]} →
          </a>
        </div>
      </PageHero>
      <section className="wrap section job-detail">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
        <div>
          <h2>{t["car.jobDescription"]}</h2>
          <p className="preserve-lines">{job.summary}</p>
          {job.requirements && (
            <>
              <h2>{t["car.requirements"]}</h2>
              <p className="preserve-lines">{job.requirements}</p>
            </>
          )}
          <ApplicationForm id={id} t={t} language={language} />
        </div>
        <aside className="job-facts">
          <h3>{t["car.jobDetails"]}</h3>
          {[
            [t["car.location"], job.location],
            [t["car.department"], job.dept],
            [t["car.type"], job.type],
            [t["car.workArrangement"], job.workplace],
            [t["car.experience"], job.experience],
            [t["car.qualification"], job.qualification],
            [t["car.salary"], job.salary],
            [t["car.posted"], job.posted],
            [t["car.deadline"], job.deadline],
          ]
            .filter(([, value]) => value)
            .map(([label, value]) => (
              <div key={label}>
                <small>{label}</small>
                <strong>{value}</strong>
              </div>
            ))}
        </aside>
      </section>
    </>
  );
}
