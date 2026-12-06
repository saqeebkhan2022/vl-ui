import ScrollReveal from "../components/ScrollReveal";
import { locale, dictionary } from "../lib/i18n";
import "./globals.css";
import { site } from "../lib/publicData";
import Header from "../components/Header";
import Footer from "../components/Footer";
export const metadata = {
  metadataBase: new URL(site),
  alternates: { canonical: site },
  title: {
    default: "Victory Line | Financial Services Introduction",
    template: "%s | Victory Line",
  },
  description:
    "Learn about Victory Line's regulated financial introduction and consultation services in Dubai, UAE. Contact our team for official company and service information.",
  openGraph: {
    siteName: "Victory Line",
    type: "website",
    title: "Victory Line | Financial Services Introduction",
    description:
      "Learn about Victory Line's regulated financial introduction and consultation services in Dubai, UAE.",
    url: site,
  },
  twitter: {
    card: "summary",
    title: "Victory Line | Financial Services Introduction",
    description:
      "Learn about Victory Line's regulated financial introduction and consultation services in Dubai, UAE.",
  },
  robots: { index: true, follow: true },
};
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
