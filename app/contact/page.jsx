import { dictionary, locale } from "../../lib/i18n";
import { site } from "../../lib/publicData";

const officeAddress =
  "Office B3907, Latifa Tower, Sheikh Zayed Road, Trade Center 1, Dubai, United Arab Emirates";
const telephone = "+971 (4) 4909 200";
const telephoneLink = "+97144909200";
const email = "info@victoryline.ae";
const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Latifa+Tower%2C+Sheikh+Zayed+Road%2C+Dubai%2C+United+Arab+Emirates";

export const metadata = {
  title: "Contact VictoryLine Financial Trading",
  description:
    "Contact VictoryLine Financial Trading in Dubai for financial consultation and broker introduction inquiries. Call +971 (4) 4909 200 or email info@victoryline.ae.",
  alternates: { canonical: `${site}/contact-us` },
  openGraph: {
    type: "website",
    title: "Contact VictoryLine Financial Trading",
    description:
      "Find VictoryLine's Dubai office address, phone number and official email.",
    url: `${site}/contact-us`,
  },
  twitter: {
    card: "summary",
    title: "Contact VictoryLine Financial Trading",
    description:
      "Find VictoryLine's Dubai office address, phone number and official email.",
  },
  robots: { index: true, follow: true },
};

export default async function Page() {
  const [t, lang] = await Promise.all([dictionary(), locale()]);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        name: t["contact.pageTitle"],
        description: metadata.description,
        url: `${site}/contact-us`,
        inLanguage: lang,
        mainEntity: { "@id": `${site}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${site}/#organization`,
        name: "Victory Line Introduction Financial Services L.L.C.",
        url: site,
        email,
        telephone,
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Office B3907, Latifa Tower, Sheikh Zayed Road, Trade Center 1",
          addressLocality: "Dubai",
          addressCountry: "AE",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <section className="innerhero">
        <div className="wrap">
          <div className="eyebrow">{t["contact.eyebrow"]}</div>
          <h1>{t["contact.pageTitle"]}</h1>
          <p>{t["contact.pageText"]}</p>
        </div>
      </section>
      <section className="wrap section contact-page">
        <div className="contact-details">
          <h2>{t["contact.title"]}</h2>
          <div className="contact-detail">
            <h3>{t["contact.address"]}</h3>
            <p>{officeAddress}</p>
            <a href={mapUrl} target="_blank" rel="noopener noreferrer">
              {t["contact.map"]} ↗
            </a>
          </div>
          <div className="contact-detail">
            <h3>{t["contact.phone"]}</h3>
            <a href={`tel:${telephoneLink}`}>{telephone}</a>
          </div>
          <div className="contact-detail">
            <h3>{t["contact.email"]}</h3>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
        </div>
        <div className="contact-message">
          <h2>{t["contact.formTitle"]}</h2>
          <p>{t["contact.formTo"]}</p>
          <a className="btn" href={`mailto:${email}`}>
            {t["contact.send"]} →
          </a>
        </div>
        <aside className="contact-disclosure">
          <h2>{t["contact.regulatoryTitle"]}</h2>
          <p>{t["contact.regulatoryText"]}</p>
          <strong>{t["contact.license"]}: 20200000252</strong>
        </aside>
      </section>
    </>
  );
}
