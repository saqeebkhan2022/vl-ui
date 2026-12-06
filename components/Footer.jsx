import Link from "next/link";

// ==========================================
// FOOTER NAVIGATION
// ==========================================

const footerSections = [
  {
    title: "Services",
    links: [
      ["/contact", "Ways to Trade (Consultation)"],
      ["/brokers", "Broker Ecosystem"],
      ["/traders", "Platform Setup (MT4/MT5)"],
      ["/traders", "Analysis Tools"],
    ],
  },

  {
    title: "Markets",
    links: [
      ["/markets", "Forex"],
      ["/markets", "Commodities"],
      ["/articles", "Daily Market Analysis"],
      ["/traders", "Economic Calendar"],
    ],
  },

  {
    title: "Academy",
    links: [
      ["/traders", "Trading Academy"],
      ["/articles", "Risk Management"],
      ["/webinars", "Expert Webinars"],
      ["/register", "Start Trading"],
    ],
  },

  {
    title: "Company",
    links: [
      ["/about", "About Victory Line"],
      ["/about", "Meet the Experts"],
      ["/cma-certificate", "Safety & Regulation"],
      ["/careers", "Careers"],
      ["/contact", "Offices & Press"],
    ],
  },

  {
    title: "Support",
    links: [
      ["/contact", "Help Centre"],
      ["/contact", "FAQs"],
      ["/contact", "Technical Support"],
      ["/contact-us", "Contact Us"],
    ],
  },
];

// ==========================================
// LEGAL POLICIES
// ==========================================

const legalLinks = [
  ["/terms-conditions", "Terms & Conditions"],
  ["/privacy-policy", "Privacy Policy"],
  ["/aml-kyc-policy", "AML & KYC Policy"],
  ["/introducer-disclosure", "Introducer Disclosure"],
  ["/risk-disclosure", "Risk Disclosure"],
  ["/brand-policy", "Brand Policy"],
];

// ==========================================
// SOCIAL MEDIA ICONS
// ==========================================

const socialLinks = [
  {
    name: "LinkedIn",
    url: process.env.NEXT_PUBLIC_LINKEDIN_URL,
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.266 2.37 4.266 5.455v6.286zM5.337 7.433a2.063 2.063 0 1 1 0-4.126 2.063 2.063 0 0 1 0 4.126zM7.119 20.452H3.555V9h3.564v11.452z",
  },

  {
    name: "X",
    url: process.env.NEXT_PUBLIC_X_URL,
    path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933zm-1.29 19.492h2.039L6.488 3.24H4.3z",
  },

  {
    name: "Facebook",
    url: process.env.NEXT_PUBLIC_FACEBOOK_URL,
    path: "M14 21.9v-9h3l.45-3.5H14V7.2c0-1 .28-1.7 1.75-1.7h1.87V2.37A25 25 0 0 0 14.9 2c-2.7 0-4.55 1.65-4.55 4.68v2.72H7.3v3.5h3.05v9z",
  },

  {
    name: "Instagram",
    url: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
    path: "M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  },

  {
    name: "Pinterest",
    url: process.env.NEXT_PUBLIC_PINTEREST_URL,
    path: "M12 2C6.48 2 2 6.48 2 12c0 4.24 2.64 7.87 6.37 9.33-.09-.79-.17-2 .04-2.86l1.17-4.96s-.3-.6-.3-1.48c0-1.39.81-2.43 1.81-2.43.85 0 1.26.64 1.26 1.41 0 .86-.54 2.14-.82 3.33-.23 1 .5 1.81 1.49 1.81 1.79 0 3.17-1.89 3.17-4.62 0-2.42-1.74-4.11-4.23-4.11-2.88 0-4.57 2.16-4.57 4.4 0 .87.33 1.81.74 2.32.08.1.09.19.07.29l-.28 1.14c-.04.18-.15.22-.35.13-1.31-.61-2.13-2.52-2.13-4.06 0-3.3 2.4-6.33 6.92-6.33 3.63 0 6.45 2.59 6.45 6.05 0 3.61-2.28 6.51-5.44 6.51-1.06 0-2.06-.55-2.4-1.2l-.65 2.48c-.23.91-.86 2.05-1.28 2.74.96.29 1.99.45 3.06.45 5.52 0 10-4.48 10-10S17.52 2 12 2z",
  },
];

// ==========================================
// PAYMENT LOGOS
// ==========================================

const paymentMethods = [
  {
    name: "Visa",
    image: "/payments/visa.png",
  },
  {
    name: "Mastercard",
    image: "/payments/mastercard.png",
  },
  {
    name: "Bank Transfer",
    image: "/payments/bank-transfer.png",
  },
  {
    name: "Apple Pay",
    image: "/payments/apple-pay.png",
  },
  {
    name: "Google Pay",
    image: "/payments/google-pay.png",
  },
];

// ==========================================
// COMMON STYLES
// ==========================================

const footerLink = `
  flex! items-start! gap-2.5!
  text-[13px]! font-normal!
  leading-[21px]!
  text-[#c2c5d8]!
  no-underline!
  transition-colors duration-200
  hover:text-[#d6b268]!
`;

const contactLink = `
  text-[13px]! font-normal!
  text-[#c2c5d8]!
  no-underline!
  hover:text-[#d6b268]!
`;

// ==========================================
// FOOTER COMPONENT
// ==========================================

export default function Footer() {
  const year = new Date().getFullYear();

  const configuredSocials = socialLinks.filter(
    (social) => Boolean(social.url)
  );

  const showPaymentMethods =
    process.env.NEXT_PUBLIC_SHOW_PAYMENT_LOGOS === "true";

  return (
    <footer
      className="
        relative! w-full!
        m-0! p-0!
        border-0!
        bg-[#0d102b]!
        text-[#c2c5d8]!
      "
    >
      <div
        className="
          mx-auto! w-full!
          max-w-[1440px]!
          px-5! pt-12!
          sm:px-8!
          lg:px-10! lg:pt-14!
        "
      >

        {/* ======================================
            MAIN FOOTER
        ====================================== */}

        <div
          className="
            grid!
            grid-cols-1!
            gap-x-7! gap-y-9!

            sm:grid-cols-2!
            lg:grid-cols-3!

            xl:grid-cols-[1.45fr_repeat(5,minmax(0,1fr))]!

            pb-9!
          "
        >

          {/* ====================================
              COMPANY INFORMATION
          ==================================== */}

          <div
            className="
              min-w-0!
              sm:col-span-2!
              lg:col-span-3!
              xl:col-span-1!
            "
          >

            {/* Company logo */}

            <Link
              href="/"
              aria-label="Victory Line homepage"
              className="
                inline-flex!
                items-center! justify-center!
                rounded-md!
                bg-white!
                px-2.5! py-2!
                mb-4!
                no-underline!
              "
            >
              <img
                src="/logo.jpg"
                width="155"
                height="55"
                alt="Victory Line Introduction Financial Services"
                loading="lazy"
                decoding="async"
                className="
                  block!
                  w-[145px]!
                  h-auto!
                  object-contain!
                "
              />
            </Link>

            {/* Company name */}

            <h3
              className="
                m-0! mb-3!
                text-[14px]!
                font-semibold!
                leading-[21px]!
                text-white!
              "
            >
              Victory Line Introduction Financial
              Services L.L.C.
            </h3>

            {/* Company description */}

            <p
              className="
                m-0! mb-4!
                text-[13px]!
                font-normal!
                leading-[22px]!
                text-[#b8bdd1]!
              "
            >
              Victory Line Introduction Financial
              Services L.L.C. acts exclusively as a
              financial introducer and consultant.
            </p>

            {/* ==================================
                SOCIAL MEDIA ICONS
            ================================== */}

            {configuredSocials.length > 0 && (
              <div
                className="
                  flex! flex-wrap!
                  items-center! gap-2.5!
                "
              >
                {configuredSocials.map(
                  ({ name, url, path }) => (
                    <a
                      key={name}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Victory Line ${name}`}
                      title={name}
                      className="
                        group
                        inline-flex!
                        h-9! w-9!
                        shrink-0!
                        items-center!
                        justify-center!

                        rounded-full!
                        bg-[#252b4b]!
                        text-[#d6b268]!
                        no-underline!

                        transition-all duration-300

                        hover:bg-[#d6b268]!
                        hover:text-[#0d102b]!
                        hover:-translate-y-1!

                        focus-visible:outline-2!
                        focus-visible:outline-[#d6b268]!
                      "
                    >
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        aria-hidden="true"
                        className="
                          block!
                          h-[17px]! w-[17px]!
                        "
                      >
                        <path d={path} />
                      </svg>
                    </a>
                  )
                )}
              </div>
            )}
          </div>

          {/* ====================================
              FOOTER LINK SECTIONS
          ==================================== */}

          {footerSections.map((section) => (
            <div
              key={section.title}
              className="min-w-0!"
            >

              {/* Section heading */}

              <h3
                className="
                  m-0!
                  text-[15px]!
                  font-semibold!
                  leading-6!
                  text-white!
                "
              >
                {section.title}
              </h3>

              {/* Gold underline */}

              <div
                aria-hidden="true"
                className="
                  mt-2.5! mb-5!
                  h-[2px]! w-[65px]!
                  rounded-full!
                  bg-[#d6b268]!
                "
              />

              {/* Navigation links */}

              <ul
                className="
                  m-0! p-0!
                  flex! flex-col!
                  gap-3!
                  list-none!
                "
              >
                {section.links.map(
                  ([href, label]) => (
                    <li
                      key={label}
                      className="
                        m-0! p-0!
                        min-w-0!
                        list-none!
                      "
                    >
                      <Link
                        href={href}
                        className={footerLink}
                      >

                        {/* Gold bullet */}

                        

                        <span className="min-w-0!">
                          {label}
                        </span>

                      </Link>
                    </li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>

        {/* ======================================
            LEGAL LINKS
        ====================================== */}

        <div
          id="legal"
          className="
            border-t! border-[#282c49]!
            py-7!
          "
        >
          <nav
            aria-label="Legal policies"
            className="
              flex! flex-wrap!
              items-center! justify-center!
              gap-x-3! gap-y-3!
            "
          >

            <span
              className="
                mr-2!
                text-[13px]!
                font-semibold!
                text-white!
              "
            >
              Legal :
            </span>

            {legalLinks.map(
              ([href, label], index) => (
                <div
                  key={href}
                  className="
                    flex! items-center! gap-3!
                  "
                >
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="
                        hidden! sm:block!
                        h-3!
                        w-px!
                        bg-[#525775]!
                      "
                    />
                  )}

                  <Link
                    href={href}
                    className="
                      whitespace-nowrap!
                      text-[12px]!
                      font-normal!
                      leading-5!
                      text-[#c2c5d8]!
                      no-underline!
                      transition-colors
                      hover:text-[#d6b268]!
                    "
                  >
                    {label}
                  </Link>
                </div>
              )
            )}

          </nav>
        </div>

        {/* ======================================
            PAYMENT METHOD LOGOS
        ====================================== */}

        {/* PAYMENT METHOD LOGOS */}

{showPaymentMethods && (
  <div className="border-t! border-[#282c49]! py-8!">
    <p className="m-0! mb-5! text-center! text-[12px]! font-normal! text-[#9ca1bb]!">
      Payment methods available through participating partner brokers
    </p>

    <div className="flex! flex-wrap! items-center! justify-center! gap-3! sm:gap-5!">
      {paymentMethods.map(({ name, image }) => (
        <div
          key={name}
          title={name}
          className="
            flex!
            h-[70px]! w-[125px]!
            shrink-0!
            items-center!
            justify-center!
            overflow-hidden!

            rounded-[6px]!
            bg-white!
            p-2!

            transition-transform
            duration-200
            hover:-translate-y-1!

            max-[600px]:h-[60px]!
            max-[600px]:w-[100px]!
          "
        >
          <img
            src={image}
            alt={name}
            loading="lazy"
            decoding="async"
            className="
              block!
              w-full!
              h-full!
              max-w-none!
              max-h-none!
              object-contain!
              scale-[1.2]!
            "
          />
        </div>
      ))}
    </div>
  </div>
)}

        {/* ======================================
            RISK WARNING
        ====================================== */}

        <div
          className="
            border-t! border-[#282c49]!
            py-5!
          "
        >
          <p
            className="
              m-0!
              text-[11px]!
              font-normal!
              leading-[20px]!
              text-[#9ca1bb]!
              text-center!
            "
          >
            <strong className="font-semibold! text-[#c2c5d8]!">
              Risk warning:
            </strong>{" "}
            Trading leveraged products such as forex
            and CFDs carries a high level of risk
            and may not be suitable for all investors.
            Victory Line acts only as an introducer;
            it does not execute trades or hold
            client funds.
          </p>
        </div>

      </div>

      {/* ========================================
          BOTTOM REGULATION & COPYRIGHT BAR
      ======================================== */}

      <div
        className="
          w-full!
          border-t! border-[#282c49]!
          bg-[#090c23]!
        "
      >
        <div
          className="
            mx-auto!
            max-w-[1440px]!

            flex! flex-col!
            items-center!
            justify-between!
            gap-3!

            px-5! py-5!
            sm:px-8!

            lg:flex-row!
            lg:px-10!
          "
        >

          {/* Licence information */}

          <div
            className="
              flex! flex-wrap!
              items-center! justify-center!
              gap-x-2! gap-y-1!

              text-center!
              text-[12px]!
              font-medium!
              text-[#c2c5d8]!
            "
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="
                h-[17px]! w-[17px]!
                shrink-0!
                text-[#d6b268]!
              "
            >
              <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z" />
              <path d="m9 12 2 2 4-4" />
            </svg>

            <span>
              Capital Market Authority (CMA)
            </span>

            <span
              aria-hidden="true"
              className="text-[#525775]!"
            >
              |
            </span>

            <Link
              href="/cma-certificate"
              className="
                font-semibold!
                text-[#d6b268]!
                no-underline!
                hover:underline!
              "
            >
              Licence: 20200000252
            </Link>
          </div>

          {/* Copyright */}

          <small
            className="
              m-0!
              text-center!
              text-[11px]!
              font-normal!
              leading-5!
              text-[#9ca1bb]!
            "
          >
            © {year} Victory Line Introduction
            Financial Services L.L.C.
            All rights reserved.
          </small>

        </div>
      </div>
    </footer>
  );
}