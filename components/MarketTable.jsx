"use client";

import { useState } from "react";
import useQuotes from "../lib/useQuotes";

function numberLocale(language) {
  return language === "ar" ? "ar" : language === "hi" ? "hi-IN" : "en-US";
}

export default function MarketTable({ t, language }) {
  const data = useQuotes();
  const [query, setQuery] = useState("");
  const locale = numberLocale(language);
  const headings = [
    "mk.instrument",
    "mk.symbol",
    "mk.latestPrice",
    "mk.changePercent",
    "mk.quoteTime",
    "mk.market",
  ];

  return (
    <div className="marketpanel">
      <input
        placeholder={t["mk.search"]}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div className="tablescroll">
        <table>
          <thead>
            <tr>
              {headings.map((key) => (
                <th key={key}>{t[key]}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.quotes
              .filter((quote) =>
                (quote.name + quote.symbol)
                  .toLowerCase()
                  .includes(query.toLowerCase())
              )
              .map((quote) => (
                <tr key={quote.symbol}>
                  <td>{quote.name}</td>
                  <td>{quote.symbol}</td>
                  <td>
                    {Number.isFinite(quote.price)
                      ? quote.price.toLocaleString(locale, {
                          maximumFractionDigits: 6,
                        })
                      : "—"}
                  </td>
                  <td className={quote.percent >= 0 ? "up" : "down"}>
                    {quote.percent === null
                      ? "—"
                      : `${quote.percent.toLocaleString(locale, {
                          maximumFractionDigits: 2,
                        })}%`}
                  </td>
                  <td>{quote.timestamp || t["mk.notSupplied"]}</td>
                  <td>
                    {quote.marketOpen === null
                      ? t["mk.unknown"]
                      : t[quote.marketOpen ? "mk.open" : "mk.closed"]}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
      {!data.quotes.length && (
        <p>
          {data.state === "loading" ? t["mk.loading"] : t["mk.unavailable"]}
        </p>
      )}
      <small>
        {t["mk.source"]}: Twelve Data. {t["mk.delayed"]}{" "}
        {data.state === "stale" ? t["mk.cached"] : ""}{" "}
        {data.fetchedAt ? `${t["mk.retrieved"]}: ${data.fetchedAt}` : ""}
      </small>
    </div>
  );
}
