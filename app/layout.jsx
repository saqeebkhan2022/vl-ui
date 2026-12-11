import ScrollReveal from "../components/ScrollReveal";
import { locale, dictionary } from "../lib/i18n";
import "./globals.css";
import { site } from "../lib/publicData";
import Header from "../components/Header";
import Footer from "../components/Footer";

export async function generateMetadata() {
  const t = await dictionary();
  const title = t["site.title"];
  const description = t["site.description"];

  return {
    metadataBase: new URL(site),
    alternates: { canonical: site },
    title: { default: title, template: `%s | ${t["site.name"]}` },
    description,
    openGraph: {
      siteName: t["site.name"],
      type: "website",
      title,
      description,
      url: site,
    },
    twitter: { card: "summary", title, description },
    robots: { index: true, follow: true },
  };
}

export default async function Layout({ children }) {
  const lang = await locale(),
    t = await dictionary();
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <body>
        <Header lang={lang} t={t} />
        <main>{children}</main>
        <Footer t={t} />
        <ScrollReveal />
      </body>
    </html>
  );
}
