"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Certificate from "./Certificate";

const menuGroups = [
  {
    id: "trading",
    title: "menu.trading",
    overview: "/ways-to-trade",
    links: [
      { title: "menu.ways", href: "/ways-to-trade" },
      { title: "menu.brokers", href: "/broker-ecosystem" },
      {
        title: "menu.platform",
        detail: "menu.platformDetail",
        href: "/platform-setup",
      },
      {
        title: "menu.operations",
        detail: "menu.operationsDetail",
        href: "/operational-guides",
      },
      { title: "menu.analysis", href: "/analysis-tools" },
      {
        title: "menu.portal",
        detail: "menu.portalDetail",
        href: "/client-portal",
      },
    ],
  },
  {
    id: "markets",
    title: "menu.markets",
    overview: "/market-overview",
    links: [
      { title: "menu.marketOverview", href: "/market-overview" },
      {
        title: "menu.forex",
        detail: "menu.forexDetail",
        href: "/forex",
      },
      {
        title: "menu.crypto",
        detail: "menu.cryptoDetail",
        href: "/cryptocurrencies",
      },
      {
        title: "menu.dailyAnalysis",
        detail: "menu.dailyAnalysisDetail",
        href: "/daily-analysis",
      },
      { title: "menu.calendar", href: "/economic-calendar" },
    ],
  },
  {
    id: "plans",
    title: "menu.plans",
    overview: "/business-model",
    links: [
      {
        title: "menu.businessModel",
        detail: "menu.businessModelDetail",
        href: "/business-model",
      },
      {
        title: "menu.consultationPlans",
        detail: "menu.consultationPlansDetail",
        href: "/consultation-plans",
      },
      {
        title: "menu.costs",
        detail: "menu.costsDetail",
        href: "/broker-cost-transparency",
      },
    ],
  },
  {
    id: "learning",
    title: "menu.learning",
    overview: "/trading-academy",
    links: [
      { title: "menu.academy", detail: "menu.academyDetail", href: "/trading-academy" },
      { title: "menu.risk", detail: "menu.riskDetail", href: "/risk-management" },
      { title: "menu.guides", href: "/market-guides-investmate" },
      { title: "menu.webinars", href: "/expert-webinars" },
      { title: "menu.psychology", href: "/trading-psychology" },
      { title: "menu.glossary", href: "/glossary" },
      { title: "menu.demo", detail: "menu.demoDetail", href: "/open-demo-account" },
    ],
  },
  {
    id: "company",
    title: "menu.company",
    overview: "/about-us",
    links: [
      { title: "menu.about", detail: "menu.aboutDetail", href: "/about-us" },
      {
        title: "menu.team",
        detail: "menu.teamDetail",
        href: "/expert-team",
      },
      {
        title: "menu.safety",
        detail: "menu.safetyDetail",
        href: "/safety-regulation",
      },
      { title: "menu.offices", href: "/offices-press" },
    ],
  },
];

export default function Header({ lang, t }) {
  const path = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const menuTriggers = useRef({});
  const menuCloseTimer = useRef(null);
  const selectedMenu = menuGroups.find((group) =>
    group.links.some(
      ({ href }) => path === href || path.startsWith(`${href}/`)
    )
  )?.id;

  function clearMenuClose() {
    if (menuCloseTimer.current !== null) {
      window.clearTimeout(menuCloseTimer.current);
      menuCloseTimer.current = null;
    }
  }

  function openMenu(menuId) {
    clearMenuClose();
    setActiveMenu(menuId);
  }

  function scheduleMenuClose() {
    clearMenuClose();
    menuCloseTimer.current = window.setTimeout(() => {
      setActiveMenu(null);
      menuCloseTimer.current = null;
    }, 250);
  }

  function closeMenus() {
    clearMenuClose();
    setActiveMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => () => clearMenuClose(), []);

  return (
    <div className="siteheader">
      <div className="topbar">
        <div className="wrap topflex">
          <div>
            ♧ {t["top.cma"]} · <Certificate label={t["top.view"]} />
          </div>
          <div className="languages">
            {[
              ["en", "EN"],
              ["ar", "العربية"],
              ["hi", "हिन्दी"],
            ].map(([code, label]) => (
              <button
                key={code}
                className={lang === code ? "chosen" : ""}
                onClick={() => {
                  document.cookie =
                    "vl_language=" +
                    code +
                    "; Path=/; Max-Age=31536000; SameSite=Lax";
                  window.location.reload();
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <header>
        <div className="wrap navigation">
          <Link className="brand" href="/" onClick={closeMenus}>
            <img src="/logo.jpg" alt="Victory Line" width="175" height="55" />
          </Link>
          <button
            className={`mobilemenu${mobileOpen ? " is-open" : ""}`}
            onClick={() => {
              setMobileOpen((value) => !value);
              setActiveMenu(null);
            }}
            aria-expanded={mobileOpen}
            aria-label={t["nav.menu"]}
          >
            <span className="mobilemenu-line" />
            <span className="mobilemenu-line" />
            <span className="mobilemenu-line" />
          </button>
          <nav
            className={`mega-nav${mobileOpen ? " navopen" : ""}`}
            aria-label={t["nav.primary"]}
            onKeyDown={(event) => {
              if (event.key === "Escape" && activeMenu) {
                event.preventDefault();
                menuTriggers.current[activeMenu]?.focus();
                setActiveMenu(null);
              }
            }}
          >
            {menuGroups.map((group) => {
              const expanded = activeMenu === group.id;
              const selected = selectedMenu === group.id;
              return (
                <div
                  className={`navgroup${expanded ? " menuopen" : ""}`}
                  key={group.id}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") openMenu(group.id);
                  }}
                  onPointerLeave={(event) => {
                    if (event.pointerType === "mouse") scheduleMenuClose();
                  }}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      clearMenuClose();
                      setActiveMenu(null);
                    }
                  }}
                >
                  <button
                    className={`navtrigger${selected ? " selected" : ""}`}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={expanded ? `menu-${group.id}` : undefined}
                    ref={(element) => {
                      menuTriggers.current[group.id] = element;
                    }}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") openMenu(group.id);
                    }}
                    onClick={() => {
                      clearMenuClose();
                      setActiveMenu((current) =>
                        current === group.id ? null : group.id
                      );
                    }}
                  >
                    {t[group.title]}
                    <span className="menu-chevron" aria-hidden="true" />
                  </button>
                  {expanded && (
                    <div
                      className="mega-panel"
                      id={`menu-${group.id}`}
                      role="region"
                      aria-label={`${t[group.title]} ${t["menu.links"]}`}
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") openMenu(group.id);
                      }}
                      onPointerLeave={(event) => {
                        if (event.pointerType === "mouse") scheduleMenuClose();
                      }}
                    >
                      <div className="mega-panel-inner">
                        <Link
                          className="mega-heading"
                          href={group.overview}
                          onClick={closeMenus}
                        >
                          <span>{t[group.title]}</span>
                          <span className="mega-arrow" aria-hidden="true">
                            →
                          </span>
                        </Link>
                        <div className="mega-links">
                          {group.links.map(({ title, detail, href }, index) => (
                            <Link
                              className="mega-link"
                              href={href}
                              key={`${title}-${index}`}
                              onClick={closeMenus}
                            >
                              <span className="mega-dot" aria-hidden="true">
                                •
                              </span>
                              <span>
                                <strong>{t[title]}</strong>
                                {detail && <span className="mega-detail"> ({t[detail]})</span>}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            <Link
              className="btn mobile-trading-cta"
              href="/register"
              onClick={closeMenus}
            >
              {t["nav.start"]}
            </Link>
          </nav>
          <Link className="btn desktop-trading-cta" href="/register" onClick={closeMenus}>
            {t["nav.start"]}
          </Link>
        </div>
      </header>
    </div>
  );
}
