import { notFound } from "next/navigation";
import Link from "next/link";
import { readFileSync } from "node:fs";
import path from "node:path";
import {
  resources,
  policies,
  extraResources,
} from "../../lib/siteContent";
import { resourcePageContent } from "../../lib/resourcePageContent";
import { resourceTranslations } from "../../lib/resourceTranslations";
import { policyContent } from "../../lib/policyContent";
import { site } from "../../lib/publicData";
import { dictionary, locale } from "../../lib/i18n";
import AIArtwork from "../../components/AIArtwork";
import PageHero from "../../components/PageHero";

const policyLinks = policyContent.map(({ slug, title }) => [slug, title]);

export function generateStaticParams() {
  return [...resources, ...policies].map(([resource]) => ({ resource }));
}

export async function generateMetadata({ params }) {
  const { resource } = await params;
  const t = await dictionary();
  const resourcePage = resourcePageContent.find((item) => item.slug === resource);
  if (resourcePage) {
    const lang = await locale();
    const page = { ...resourcePage, ...resourceTranslations[lang]?.[resource] };
    const url = `${site}/${page.slug}`;
    const title = page.title;
    return {
      title,
      description: page.description,
      alternates: { canonical: url },
      openGraph: {
        title: `${title} | Victory Line`,
        description: page.description,
        url,
        type: "website",
      },
      twitter: {
        card: "summary",
        title: `${title} | Victory Line`,
        description: page.description,
      },
      robots: { index: true, follow: true },
    };
  }

  const policy = policyContent.find((item) => item.slug === resource);
  if (policy) {
    const url = `${site}/${policy.slug}`;
    return {
      title: policy.title,
      description: policy.description,
      alternates: { canonical: url },
      openGraph: {
        title: policy.title,
        description: policy.description,
        url,
        type: "article",
      },
      twitter: { card: "summary", title: policy.title, description: policy.description },
      robots: { index: true, follow: true },
    };
  }

  const item = resources.find(([slug]) => slug === resource);
  return item
    ? {
        title: item[1],
        description: item[2] || t["site.description"],
        alternates: { canonical: `${site}/${resource}` },
      }
    : { title: t["resource.notFound"], robots: { index: false, follow: false } };
}

export default async function Page({ params }) {
  const { resource } = await params;
  const [lang, t] = await Promise.all([locale(), dictionary()]);
  const policy = policyContent.find((item) => item.slug === resource);
  const resourcePage = resourcePageContent.find((item) => item.slug === resource);
  const translation = resourceTranslations[lang]?.[resource];
  const item = resources.find(([slug]) => slug === resource);
  if (policy) return <PolicyPage policy={policy} lang={lang} t={t} />;
  if (resourcePage) {
    return (
      <ResourcePage
        resource={{ ...resourcePage, ...translation }}
        lang={translation ? lang : "en"}
        t={t}
      />
    );
  }
  if (!item) notFound();
  const fallbackTitle = translation?.title || item[1];
  const fallbackDescription = translation?.description || item[2];
  return (
    <>
      <PageHero
        variant={`resource-${resource}`}
        eyebrow={t["resource.eyebrow"]}
        title={fallbackTitle}
        t={t}
      />
      <section className="wrap section articlebody">
        <p>{fallbackDescription}</p>
        <div className="actions">
          <Link className="btn" href="/contact">
            {t["resource.contact"]} →
          </Link>
          <Link className="textlink" href="/register">
            {t["common.register"]}
          </Link>
        </div>
        <h2>{t["common.relatedResources"]}</h2>
        <div className="resource-links">
          {extraResources.map(([label, href]) => {
            const slug = href.replace(/^\//, "");
            const resourcePage = resourcePageContent.find(
              (entry) => entry.slug === slug
            );
            const translatedTitle =
              resourceTranslations[lang]?.[slug]?.title ||
              resourcePage?.title ||
              label;
            return (
              <Link key={href} href={href}>
                {translatedTitle} →
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}

function ResourcePage({ resource, lang, t }) {
  const pageUrl = `${site}/${resource.slug}`;
  const labels = {
    en: { home: "Home", resources: "Trading resources", breadcrumb: "Breadcrumb", eyebrow: "VICTORY LINE · RESOURCE CENTER" },
    ar: { home: "الرئيسية", resources: "موارد التداول", breadcrumb: "مسار التنقل", eyebrow: "فيكتوري لاين · مركز الموارد" },
    hi: { home: "होम", resources: "ट्रेडिंग संसाधन", breadcrumb: "ब्रेडक्रंब", eyebrow: "विक्ट्री लाइन · संसाधन केंद्र" },
  }[lang];
  const markdown = readFileSync(
    path.join(
      process.cwd(),
      "content",
      "resources",
      ...(lang === "en" ? [] : [lang]),
      `${resource.slug}.md`
    ),
    "utf8"
  );
  const sections = groupResourceSections(parseDocument(markdown));
  let imageSectionIndex = 0;
  const resourceSections = sections.map((section, index) => {
    const featureGroup = extractFeatureCards(section.blocks);
    const images = section.blocks
      .filter(
        (block) =>
          block.type === "image" &&
          !block.src.endsWith("/icon_check.avif")
      )
      .filter(
        (image, imageIndex, allImages) =>
          allImages.findIndex((candidate) => candidate.src === image.src) ===
          imageIndex
      );
    const textBlocks = featureGroup
      ? featureGroup.before
      : section.blocks.filter((block) => block.type !== "image");
    const imageLeft = images.length > 0 && imageSectionIndex % 2 === 1;
    if (images.length) imageSectionIndex += 1;
    return { section, index, images, textBlocks, imageLeft, featureCards: featureGroup?.cards };
  });
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: resource.title,
        description: resource.description,
        inLanguage: lang,
        url: pageUrl,
        isPartOf: { "@type": "WebSite", name: "Victory Line", url: site },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: labels.home, item: site },
          {
            "@type": "ListItem",
            position: 2,
            name: labels.resources,
            item: `${site}/traders`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: resource.title,
            item: pageUrl,
          },
        ],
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
      <section className="innerhero policy-hero resource-hero">
        <div className="wrap policy-hero-grid resource-hero-grid">
          <div>
            <nav aria-label={labels.breadcrumb} className="policy-breadcrumbs">
              <Link href="/">{labels.home}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/traders">{labels.resources}</Link>
            </nav>
            <div className="eyebrow">{labels.eyebrow}</div>
            <h1>{resource.heroTitle}</h1>
            <p className="resource-tagline">{resource.tagline}</p>
            <p className="resource-intro">{resource.introduction}</p>
            <Link className="btn" href="/contact">
              {resource.ctaLabel} →
            </Link>
          </div>
          <div className="resource-art">
            <AIArtwork
              variant={resource.slug}
              title={resource.heroTitle}
              labels={t}
            />
          </div>
        </div>
      </section>

      <div className="wrap section resource-layout">
        <article className="policy-content resource-content">
          {resourceSections.map(({ section, index, images, textBlocks, imageLeft, featureCards }) => (
            <section
              className={`resource-section-row${featureCards ? " has-feature-cards" : ""}${images.length ? (imageLeft ? " image-left" : "") : " text-only"}`}
              key={section.heading}
            >
                <div className="resource-section-copy" id={`resource-section-${index + 1}`}>
                  <span className="policy-section-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2>{section.heading}</h2>
                  {textBlocks.map((block, blockIndex) =>
                    renderDocumentBlock(block, `${index}-${blockIndex}`, t)
                  )}
                  {featureCards && (
                    <div className="resource-feature-cards">
                      {featureCards.map((card, cardIndex) => (
                        <article className="resource-feature-card" key={card.heading}>
                          <span className="resource-feature-number" aria-hidden="true">
                            {String(cardIndex + 1).padStart(2, "0")}
                          </span>
                          <h3>{card.heading}</h3>
                          {card.blocks.map((block, blockIndex) =>
                            renderDocumentBlock(
                              block,
                              `${index}-card-${cardIndex}-${blockIndex}`,
                              t
                            )
                          )}
                        </article>
                      ))}
                    </div>
                  )}
                </div>
                {images.length > 0 && (
                  <div className={`resource-section-visual${images.length > 1 ? " image-gallery" : ""}`}>
                    {images.map((image, imageIndex) => (
                      <figure className="resource-content-image" key={`${image.src}-${imageIndex}`}>
                        <AIArtwork
                          variant={`${resource.slug}-${section.heading}-${image.src}`}
                          title={`${section.heading}: ${image.alt}`}
                        />
                      </figure>
                    ))}
                  </div>
                )}
            </section>
          ))}
        </article>
      </div>
    </>
  );
}

function extractFeatureCards(blocks) {
  const iconIndexes = blocks.reduce((indexes, block, index) => {
    if (block.type === "image" && block.src.endsWith("/icon_check.avif")) {
      indexes.push(index);
    }
    return indexes;
  }, []);

  if (
    iconIndexes.length !== 3 ||
    iconIndexes.some((iconIndex) => blocks[iconIndex + 1]?.type !== "heading")
  ) {
    return null;
  }

  return {
    before: blocks.slice(0, iconIndexes[0]).filter((block) => block.type !== "image"),
    cards: iconIndexes.map((iconIndex, cardIndex) => {
      const endIndex = iconIndexes[cardIndex + 1] ?? blocks.length;
      return {
        heading: blocks[iconIndex + 1].text,
        blocks: blocks.slice(iconIndex + 2, endIndex),
      };
    }),
  };
}

function PolicyPage({ policy, lang, t }) {
  const pageUrl = `${site}/${policy.slug}`;
  const markdown = readFileSync(
    path.join(process.cwd(), "content", "policies", `${policy.slug}.md`),
    "utf8"
  );
  const sections = parseDocument(markdown);
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        name: policy.title,
        description: policy.description,
        inLanguage: lang,
        url: pageUrl,
        isPartOf: { "@type": "WebSite", name: "Victory Line", url: site },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: t["nav.home"],
            item: site,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: t["footer.legal"],
            item: `${site}/#legal`,
          },
          { "@type": "ListItem", position: 3, name: policy.title, item: pageUrl },
        ],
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
      <section className="innerhero policy-hero">
        <div className="wrap policy-hero-grid">
          <div>
            <nav
              aria-label={t["resource.breadcrumb"]}
              className="policy-breadcrumbs"
            >
              <Link href="/">{t["nav.home"]}</Link>
              <span aria-hidden="true">/</span>
              <Link href="/#legal">{t["footer.legal"]}</Link>
            </nav>
            <div className="eyebrow">{t["policy.library"]}</div>
            <h1>{policy.title}</h1>
          </div>
          <div className="policy-art">
            <AIArtwork
              variant={`policy-${policy.slug}`}
              title={policy.title}
              labels={t}
            />
          </div>
        </div>
      </section>

      <div className="wrap section policy-layout">
        <aside className="policy-sidebar">
          <h2>{t["policy.onPage"]}</h2>
          <nav aria-label={t["policy.onPage"]}>
            {sections.map((section, index) => (
              <a key={section.heading} href={`#policy-section-${index + 1}`}>
                {section.heading}
              </a>
            ))}
          </nav>
          <div className="policy-sidebar-related">
            <h2>{t["policy.related"]}</h2>
            {policyLinks
              .filter(([slug]) => slug !== policy.slug)
              .map(([slug, title]) => (
                <Link key={slug} href={`/${slug}`}>
                  {title}
                </Link>
              ))}
          </div>
        </aside>

        <div className="policy-content">
          {sections.map((section, index) => (
            <section
              className="policy-section"
              id={`policy-section-${index + 1}`}
              key={section.heading}
            >
              {section.level < 4 && (
                <span className="policy-section-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              )}
              {section.level < 4 ? (
                <h2>{section.heading}</h2>
              ) : (
                <h3>{section.heading}</h3>
              )}
              {section.blocks.map((block, blockIndex) =>
                renderDocumentBlock(block, `${index}-${blockIndex}`, t)
              )}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

function parseDocument(markdown) {
  const sections = [];
  let current = null;
  let paragraph = [];
  const flushParagraph = () => {
    if (paragraph.length) {
      current?.blocks.push({ type: "paragraph", text: paragraph.join(" ") });
      paragraph = [];
    }
  };
  const startSection = (level, heading) => {
    if (!current && paragraph.length) {
      current = { level: 2, heading: "Policy details", blocks: [] };
      sections.push(current);
    }
    flushParagraph();
    current = { level, heading: heading.trim(), blocks: [] };
    sections.push(current);
  };
  const lines = markdown.replace(/\r/g, "").split("\n");

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].trim();
    if (!line) {
      flushParagraph();
      continue;
    }
    if (line === "---") continue;

    const image = line.match(
      /^!\[([^\]]*)\]\((\/resources\/[a-z0-9-]+\/[a-z0-9._-]+\.avif)\)$/i
    );
    if (image) {
      flushParagraph();
      current.blocks.push({ type: "image", alt: image[1], src: image[2] });
      continue;
    }
    if (line.startsWith("![")) continue;

    const heading = line.match(/^(#{2,4})\s+(.+)$/);
    if (heading) {
      startSection(heading[1].length, heading[2]);
      continue;
    }
    if (!current) startSection(2, "Policy details");

    if (/^\|/.test(line)) {
      flushParagraph();
      const rows = [];
      while (index < lines.length && /^\s*\|/.test(lines[index])) {
        const cells = lines[index]
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((cell) => cell.trim());
        if (!cells.every((cell) => /^:?-{3,}:?$/.test(cell))) rows.push(cells);
        index += 1;
      }
      index -= 1;
      current.blocks.push({ type: "table", rows });
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      flushParagraph();
      const items = [];
      while (index < lines.length && /^\s*[-*]\s+/.test(lines[index])) {
        items.push(lines[index].trim().replace(/^[-*]\s+/, ""));
        index += 1;
      }
      index -= 1;
      current.blocks.push({ type: "list", items });
      continue;
    }
    paragraph.push(line);
  }
  flushParagraph();
  return sections;
}

function groupResourceSections(sections) {
  const groups = [];
  let current = null;
  for (const section of sections) {
    if (section.level === 2) {
      current = { heading: section.heading, blocks: [...section.blocks] };
      groups.push(current);
    } else if (current) {
      current.blocks.push(
        { type: "heading", level: section.level, text: section.heading },
        ...section.blocks
      );
    }
  }
  return groups;
}

function renderDocumentBlock(block, key, t = {}) {
  if (block.type === "heading") {
    return block.level < 4 ? (
      <h3 className="resource-subheading" key={key}>{block.text}</h3>
    ) : (
      <h4 key={key}>{block.text}</h4>
    );
  }
  if (block.type === "image") {
    return (
      <figure className="resource-content-image" key={key}>
        <AIArtwork
          variant={`${key}-${block.src}`}
          title={block.alt || t["resource.genericArtTitle"] || "Financial resource"}
          labels={t}
        />
      </figure>
    );
  }
  if (block.type === "list") {
    return (
      <ul key={key}>
        {block.items.map((item) => (
          <li key={item}>{renderDocumentInline(item)}</li>
        ))}
      </ul>
    );
  }
  if (block.type === "table") {
    const [headings, ...rows] = block.rows;
    return (
      <div className="tablescroll" key={key}>
        <table>
          <thead>
            <tr>{headings.map((cell) => <th key={cell}>{renderDocumentInline(cell)}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => <td key={cellIndex}>{renderDocumentInline(cell)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return <p key={key}>{renderDocumentInline(block.text)}</p>;
}

function renderDocumentInline(text) {
  const tokens = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g);
  return tokens.map((token, index) => {
    const bold = token.match(/^\*\*(.+)\*\*$/);
    if (bold) return <strong key={index}>{bold[1]}</strong>;
    const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const href = /victoryline\.ae\/contactus/i.test(link[2])
        ? "/contact"
        : link[2] === "#"
          ? null
          : link[2];
      return href ? (
        <Link key={index} href={href}>{link[1]}</Link>
      ) : (
        <span key={index}>{link[1]}</span>
      );
    }
    return token;
  });
}
