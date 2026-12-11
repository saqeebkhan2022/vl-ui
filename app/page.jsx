import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChartNoAxesCombined,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Settings,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import { dictionary, locale } from "../lib/i18n";
import { listPublic, site } from "../lib/publicData";
import MarketHero from "../components/MarketHero";
import Certificate from "../components/Certificate";
import HomeMarkets from "../components/HomeMarkets";
import HomeContentSections from "../components/HomeContentSections";
import AIArtwork from "../components/AIArtwork";

export const metadata = { alternates: { canonical: site + "/" } };

const wrap = "mx-auto! w-full! max-w-[1240px]! px-6! lg:px-8!";
const section = "py-16! md:py-24!";
const split =
  "grid! grid-cols-1! items-center! gap-10! lg:grid-cols-2! lg:gap-16!";
const heading =
  "m-0! mb-5! text-[32px]! md:text-[40px]! font-bold! leading-[1.15]! text-[#111638]!";
const body = "m-0! mb-5! text-[16px]! leading-[1.8]! text-[#535a75]!";
const card = "min-w-0! rounded-[20px]! border! border-[#e1e5ee]! bg-white! p-7!";
const button =
  "inline-flex! items-center! gap-3! rounded-[7px]! bg-[#111638]! px-5! py-3! text-white! font-semibold! text-sm!";

function Eyebrow({ children }) {
  return (
    <div className="mb-3! text-xs! font-bold! tracking-[.12em]! text-[#947125]! uppercase!">
      {children}
    </div>
  );
}

function Features({ items }) {
  return (
    <div className="grid! grid-cols-1! gap-4! sm:grid-cols-2! lg:grid-cols-4!">
      {items.map(([title, text]) => (
        <div className={card} key={title}>
          <CheckCircle2 className="mb-5! text-[#ac8537]!" size={32} />
          <h3 className="mb-3! text-xl! font-bold!">{title}</h3>
          <p className="m-0! text-[#535a75]! leading-relaxed!">{text}</p>
        </div>
      ))}
    </div>
  );
}

export default async function Home() {
  const [t, language, articlesResult, webinarsResult] = await Promise.all([
    dictionary(),
    locale(),
    listPublic("/articles"),
    listPublic("/webinars"),
  ]);
  const features = [
    [t["home.regulatoryTitle"], t["home.regulatoryText"]],
    [t["home.expertsTitle"], t["home.expertsText"]],
    [t["home.autonomyTitle"], t["home.autonomyText"]],
    [t["home.growthTitle"], t["home.growthText"]],
  ];
  const onboarding = [
    [MessageCircle, t["home.consultationTitle"], t["home.consultationText"]],
    [BookOpen, t["home.educationTitle"], t["home.educationText"]],
    [Users, t["home.brokerTitle"], t["home.brokerText"]],
  ];
  const approachStats = [1, 2, 3, 4, 5].map((index) =>
    t[`home.approachStat.${index}`]
  );
  const learningItems = [1, 2, 3, 4, 5].map((index) =>
    t[`home.learning.${index}`]
  );
  const tools = [
    [
      ChartNoAxesCombined,
      t["home.toolCalculators"],
      t["home.toolCalculatorsText"],
      "/traders",
    ],
    [
      CalendarDays,
      t["home.toolCalendar"],
      t["home.toolCalendarText"],
      "/traders",
    ],
    [
      Download,
      t["home.toolPlatforms"],
      t["home.toolPlatformsText"],
      "/platform-setup",
    ],
  ];

  return (
    <>
      <MarketHero t={t} language={language} />

      <section className={`bg-[#f6f9fc]! ${section}`}>
        <div className={wrap} data-reveal="left">
          <Eyebrow>{t["home.whyEyebrow"]}</Eyebrow>
          <h2 className={heading}>{t["home.whyTitle"]}</h2>
          <Features items={features} />
          <Link className={`${button} mt-8!`} href="/expert-team">
            {t["home.meetExperts"]} <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className={section}>
        <div className={`${wrap} ${split}`}>
          <div data-reveal="left">
            <Eyebrow>{t["home.globalEyebrow"]}</Eyebrow>
            <h2 className={heading}>{t["home.globalTitle"]}</h2>
            <h3 className="text-xl!">{t["home.globalSubtitle"]}</h3>
            <p className={body}>{t["home.globalText"]}</p>
            <div className="flex! flex-wrap! gap-4!">
              <Link href="/trading-academy" className={button}>
                {t["home.training"]} <ArrowRight size={17} />
              </Link>
              <Link href="/contact" className="self-center! font-semibold!">
                {t["home.consultExpert"]} →
              </Link>
            </div>
          </div>
          <div
            data-reveal="right"
            className="grid! grid-cols-1! sm:grid-cols-2! gap-4!"
          >
            {[
              [
                ChartNoAxesCombined,
                t["home.marketIntelligence"],
                t["home.marketIntelligenceText"],
              ],
              [
                ShieldCheck,
                t["home.riskLiteracy"],
                t["home.riskLiteracyText"],
              ],
              [Settings, t["home.technicalMastery"], t["home.technicalText"]],
              [Wallet, t["home.costTransparency"], t["home.costText"]],
            ].map(([Icon, title, text]) => (
              <div className={card} key={title}>
                <Icon size={30} className="text-[#ac8537]! mb-4!" />
                <h3 className="text-lg!">{title}</h3>
                <p className="m-0! text-[#535a75]!">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-[#111638]! ${section}`}>
        <div className={wrap} data-reveal="right">
          <h2 className={`${heading} text-center! text-white!`}>
            {t["home.onboardingTitle"]}
          </h2>
          <div className="relative! grid! grid-cols-1! md:grid-cols-3! gap-8! mt-12!">
            <div
              aria-hidden="true"
              className="hidden! md:block! absolute! top-9! left-[16%]! right-[16%]! border-t-2! border-dashed! border-[#d6b268]!"
            />
            {onboarding.map(([Icon, title, text], index) => (
              <div key={title} className="relative! text-center! text-white!">
                <div className="mx-auto! mb-6! grid! h-18! w-18! place-items-center! rounded-full! bg-[#d6b268]! text-[#111638]!">
                  <Icon size={30} />
                </div>
                <h3 className="text-white! text-xl!">
                  {index + 1}. {title}
                </h3>
                <p className="text-[#c7cce1]!">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={`${wrap} ${split}`}>
          <div data-reveal="left">
            <Eyebrow>{t["home.approachEyebrow"]}</Eyebrow>
            <h2 className={heading}>{t["home.approachTitle"]}</h2>
            <h3 className="text-xl!">{t["home.approachSubtitle"]}</h3>
            <p className={body}>{t["home.approachText"]}</p>
            <Link href="/register" className={button}>
              {t["home.join"]} <ArrowRight size={18} />
            </Link>
          </div>
          <div
            data-reveal="right"
            className="grid! grid-cols-1! sm:grid-cols-2! gap-4!"
          >
            {approachStats.map((text, index) => (
              <div
                key={text}
                className={`${card}${index === 4 ? " sm:col-span-2!" : ""}`}
              >
                <CheckCircle2 size={23} className="text-[#ac8537]! mb-3!" />
                <strong className="text-[#111638]!">{text}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-[#f6f9fc]! ${section}`}>
        <div className={`${wrap} ${split}`}>
          <div data-reveal="left">
            <Eyebrow>{t["home.academyEyebrow"]}</Eyebrow>
            <h2 className={heading}>{t["home.academyTitle"]}</h2>
            <h3 className="text-xl!">{t["home.academySubtitle"]}</h3>
            <p className={body}>{t["home.academyText"]}</p>
            <ul className="space-y-3! p-0! list-none!">
              {learningItems.map((item) => (
                <li key={item} className="flex! items-center! gap-3!">
                  <CheckCircle2
                    size={18}
                    className="shrink-0! text-[#ac8537]!"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal="right">
            <AIArtwork
              variant="home-learning"
              title={t["home.academyArtTitle"]}
              labels={t}
            />
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={`${wrap} ${split}`}>
          <div data-reveal="left">
            <AIArtwork
              variant="home-compliance"
              title={t["home.complianceTitle"]}
              labels={t}
            />
          </div>
          <div data-reveal="right">
            <Eyebrow>{t["home.complianceEyebrow"]}</Eyebrow>
            <h2 className={heading}>{t["home.complianceTitle"]}</h2>
            <h3 className="text-xl!">{t["home.complianceSubtitle"]}</h3>
            <p className={body}>{t["home.complianceText"]}</p>
            <Link href="/safety-regulation" className={button}>
              {t["home.complianceLink"]}
            </Link>
          </div>
        </div>
      </section>

      <section className={`bg-[#f6f9fc]! ${section}`}>
        <div className={wrap} data-reveal="left">
          <div className="text-center! max-w-[720px]! mx-auto!">
            <Eyebrow>{t["home.trustEyebrow"]}</Eyebrow>
            <h2 className={heading}>{t["home.trustTitle"]}</h2>
            <p className={body}>{t["home.trustText"]}</p>
          </div>
          <div className="grid! grid-cols-1! md:grid-cols-2! gap-6!">
            <div className={card}>
              <h3>{t["home.clarityTitle"]}</h3>
              <p className={body}>{t["home.clarityText"]}</p>
            </div>
            <div className={card}>
              <h3>{t["home.readinessTitle"]}</h3>
              <p className={body}>{t["home.readinessText"]}</p>
            </div>
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={`${wrap} ${split}`}>
          <div data-reveal="left">
            <Eyebrow>{t["home.licenceEyebrow"]}</Eyebrow>
            <h2 className={heading}>{t["home.licenceTitle"]}</h2>
            <p className={body}>{t["home.licenceText"]}</p>
            <Certificate label={t["cma.btn"]} t={t} />
          </div>
          <div
            data-reveal="right"
            className="mx-auto! w-full! max-w-[275px]! rounded-lg! border! border-[#e1e5ee]! bg-white! p-10! text-center! shadow-xl!"
          >
            <ShieldCheck
              size={52}
              className="mx-auto! mb-5! text-[#ac8537]!"
            />
            <h3 className="text-lg!">{t["home.licenceTitle"]}</h3>
            <p className="text-sm!">{t["footer.licence"]}</p>
            <Certificate label={t["top.view"]} t={t} />
          </div>
        </div>
      </section>

      <section className={`bg-[#111638]! ${section}`}>
        <div
          className={`${wrap} grid! grid-cols-1! items-center! gap-10! lg:grid-cols-[.65fr_1.35fr]!`}
        >
          <div data-reveal="left">
            <Eyebrow>{t["home.marketsEyebrow"]}</Eyebrow>
            <h2 className={`${heading} text-white!`}>{t["home.marketsTitle"]}</h2>
            <p className="m-0! mb-6! text-[#c7cce1]!">
              {t["home.marketsText"]}
            </p>
            <Link
              href="/markets"
              className="inline-flex! items-center! gap-2! rounded! border! border-[#8890ad]! px-4! py-2! text-white!"
            >
              {t["home.allMarkets"]} <ArrowRight size={17} />
            </Link>
          </div>
          <div data-reveal="right">
            <HomeMarkets t={t} language={language} />
          </div>
        </div>
      </section>

      <HomeContentSections
        articlesResult={articlesResult}
        webinarsResult={webinarsResult}
        language={language}
        t={t}
      />

      <section className={section}>
        <div className={wrap} data-reveal="left">
          <Eyebrow>{t["home.toolsEyebrow"]}</Eyebrow>
          <h2 className={heading}>{t["home.toolsTitle"]}</h2>
          <div className="grid! grid-cols-1! sm:grid-cols-2! lg:grid-cols-3! gap-4! mt-9!">
            {tools.map(([Icon, title, text, href]) => (
              <Link
                className={`${card} block! relative! overflow-hidden! hover:shadow-md!`}
                href={href}
                key={title}
              >
                <span className="absolute! -right-8! -top-8! w-28! h-28! rounded-full! bg-[#f4ecd6]!" />
                <Icon size={22} className="relative! mb-5! text-[#947125]!" />
                <h3 className="relative! text-lg!">{title}</h3>
                <p className={body}>{text}</p>
                <ArrowRight size={18} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20! pt-8!">
        <div className={wrap}>
          <div className={split}>
            <div data-reveal="left">
              <Eyebrow>{t["home.contactEyebrow"]}</Eyebrow>
              <h2 className={heading}>{t["home.visit"]}</h2>
              <div className="grid! gap-5!">
                {[
                  [MapPin, t["contact.homeOffice"], null],
                  [Phone, "+971 (4) 4909 200", "tel:+97144909200"],
                  [Mail, "info@victoryline.ae", "mailto:info@victoryline.ae"],
                ].map(([Icon, text, href]) => (
                  <div key={text} className="flex! gap-4! items-start!">
                    <span className="grid! shrink-0! h-10! w-10! place-items-center! rounded! bg-[#f4ecd6]! text-[#947125]!">
                      <Icon size={19} />
                    </span>
                    {href ? <a href={href}>{text}</a> : <span>{text}</span>}
                  </div>
                ))}
              </div>
              <Link href="/contact-us" className={`${button} mt-7!`}>
                {t["contact.send"]}
              </Link>
            </div>
            <div
              data-reveal="right"
              className="grid! min-h-[340px]! content-center! gap-4! rounded-xl! border! border-[#e1e5ee]! bg-[#f6f9fc]! p-8!"
            >
              <MapPin size={34} className="text-[#947125]!" />
              <h3 className="m-0! text-xl!">{t["home.office"]}</h3>
              <p className="m-0! leading-relaxed! text-[#535a75]!">
                {t["contact.homeOffice"]}
              </p>
              <a
                className="font-semibold! text-[#8f6a20]! underline! underline-offset-4!"
                href="https://www.google.com/maps/search/?api=1&query=Latifa+Tower%2C+Sheikh+Zayed+Road%2C+Dubai%2C+United+Arab+Emirates"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t["home.map"]} ↗
              </a>
            </div>
          </div>
          <div
            data-reveal="right"
            className="mt-16! rounded-[24px]! bg-[#c9a24b]! p-8! md:p-12! flex! flex-wrap! gap-6! items-center! justify-between!"
          >
            <div className="max-w-[650px]!">
              <h2 className="text-[#111638]! text-3xl! mb-3!">
                {t["home.ctaTitle"]}
              </h2>
              <p className="m-0! text-[#303751]!">{t["home.ctaText"]}</p>
            </div>
            <Link className={button} href="/register">
              {t["home.ctaButton"]}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
