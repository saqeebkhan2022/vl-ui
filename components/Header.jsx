"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import Certificate from "./Certificate";

const links = [
  { title: "nav.home", href: "/" },
  { title: "nav.about", href: "/about" },
  { title: "nav.markets", href: "/markets" },
  { title: "nav.articles", href: "/articles" },
  { title: "nav.traders", href: "/traders" },
  { title: "nav.careers", href: "/careers" },
  { title: "nav.contact", href: "/contact-us" },
];

export default function Header({ lang, t }) {
  const path = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButton = useRef(null);

  function closeMenu() {
    setMobileOpen(false);
  }

  return (
    <div className="siteheader">
      <div className="topbar">
        <div className="wrap topflex">
          <div>
            ♧ {t["top.cma"]} · <Certificate label={t["top.view"]} t={t} />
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
          <Link className="brand" href="/" onClick={closeMenu}>
            <img src="/logo.jpg" alt="Victory Line" width="175" height="55" />
          </Link>
          <button
            className={`mobilemenu${mobileOpen ? " is-open" : ""}`}
            onClick={() => setMobileOpen((value) => !value)}
            aria-expanded={mobileOpen}
            aria-label={t["nav.menu"]}
            ref={menuButton}
          >
            <span className="mobilemenu-line" />
            <span className="mobilemenu-line" />
            <span className="mobilemenu-line" />
          </button>
          <nav
            className={`mega-nav primary-nav${mobileOpen ? " navopen" : ""}`}
            aria-label={t["nav.primary"]}
            onKeyDown={(event) => {
              if (event.key === "Escape" && mobileOpen) {
                closeMenu();
                menuButton.current?.focus();
              }
            }}
          >
            {links.map(({ title, href }) => {
              const selected =
                path === href || (href !== "/" && path.startsWith(`${href}/`));

              return (
                <Link
                  className={selected ? "selected" : ""}
                  href={href}
                  key={href}
                  onClick={closeMenu}
                  aria-current={selected ? "page" : undefined}
                >
                  {t[title]}
                </Link>
              );
            })}
            <Link
              className="btn mobile-trading-cta"
              href="/register"
              onClick={closeMenu}
            >
              {t["nav.start"]}
            </Link>
          </nav>
          <Link
            className="btn desktop-trading-cta"
            href="/register"
            onClick={closeMenu}
          >
            {t["nav.start"]}
          </Link>
        </div>
      </header>
    </div>
  );
}
