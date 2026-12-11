"use client";

import { useState } from "react";
import Link from "next/link";
import useQuotes from "../lib/useQuotes";

const categoryLabels = {
  all: "mk.all.cat",
  indices: "mk.indices",
  commodities: "mk.commodities",
  forex: "mk.forex",
  stocks: "mk.stocks",
};

function category(quote) {
  const symbol = (quote.symbol || "").toUpperCase();
  if (/XAU|XAG|GOLD|OIL|WTI|BRENT/.test(symbol)) return "commodities";
  if (/^[A-Z]{3}\/[A-Z]{3}$/.test(symbol)) return "forex";
  if (/SPX|NDX|DJI|US30|NAS100|US500|VIX|DXY/.test(symbol)) return "indices";
  return "stocks";
}

function numberLocale(language) {
  return language === "ar" ? "ar" : language === "hi" ? "hi-IN" : "en-US";
}

export default function HomeMarkets({ t, language }) {
  const data = useQuotes();
  const [group, setGroup] = useState("all");
  const rows = data.quotes.filter(
    (quote) => group === "all" || category(quote) === group
  );
  const locale = numberLocale(language);

  return (
    <div className="rounded-xl! bg-white! text-[#111638]! overflow-hidden!">
      <div className="flex! flex-wrap! gap-1! p-3! border-b! border-[#e1e5ee]!">
        {Object.entries(categoryLabels).map(([key, labelKey]) => (
          <button
            type="button"
            key={key}
            onClick={() => setGroup(key)}
            className={`border-0! rounded! px-3! py-2! text-sm! ${
              group === key
                ? "bg-[#111638]! text-white!"
                : "bg-transparent! text-[#535a75]!"
            }`}
          >
            {t[labelKey]}
          </button>
        ))}
      </div>
      <div className="p-5!">
        <strong>{t["mk.homeOverview"]}</strong>
        <p className="text-sm! text-[#535a75]! mt-2!">
          {t["mk.providerQuotes"]}
        </p>
        {rows.length ? (
          rows.slice(0, 8).map((quote) => (
            <div
              key={quote.symbol}
              className="grid! grid-cols-[1fr_auto_auto]! gap-3! py-3! border-b! border-[#eef0f5]! text-sm!"
            >
              <strong>{quote.name || quote.symbol}</strong>
              <span>
                {Number.isFinite(quote.price)
                  ? quote.price.toLocaleString(locale, {
                      maximumFractionDigits: 5,
                    })
                  : "—"}
              </span>
              <span
                className={
                  quote.percent >= 0 ? "text-green-700!" : "text-red-700!"
                }
              >
                {Number.isFinite(quote.percent)
                  ? `${quote.percent.toLocaleString(locale, {
                      maximumFractionDigits: 2,
                    })}%`
                  : "—"}
              </span>
            </div>
          ))
        ) : (
          <p>
            {data.state === "loading"
              ? t["mk.loadingShort"]
              : t["mk.noCategoryQuotes"]}
          </p>
        )}
      </div>
      <div className="bg-[#f3f5f9]! p-4! text-xs!">
        <p className="mb-2!">
          {t["mk.latestQuotes"]}
          {data.state === "stale" ? ` · ${t["mk.cached"]}` : ""}
        </p>
        <Link href="/markets" className="underline!">
          {t["mk.all"]} →
        </Link>
      </div>
    </div>
  );
}
