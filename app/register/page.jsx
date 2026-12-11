import { dictionary, locale } from "../../lib/i18n";
import RegistrationForm from "../../components/RegistrationForm";
import AIArtwork from "../../components/AIArtwork";

export async function generateMetadata() {
  const t = await dictionary();
  return {
    title: t["reg.title"],
    description: t["reg.sub"],
    robots: { index: false, follow: false },
  };
}

export default async function Page() {
  const [t, language] = await Promise.all([dictionary(), locale()]);

  return (
    <section className="wrap section registration-page">
      <AIArtwork
        variant="registration"
        title={t["reg.artTitle"]}
        labels={t}
      />
      <RegistrationForm t={t} language={language} />
    </section>
  );
}
