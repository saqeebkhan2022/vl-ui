"use client";

import useQuotes from "../lib/useQuotes";

function numberLocale(language) {
  return language === "ar" ? "ar" : language === "hi" ? "hi-IN" : "en-US";
}

export default function MarketTicker({ t, language }) {
  const data = useQuotes();
  const locale = numberLocale(language);

  return (
    <div className="marketstrip">
      <b>{t["mk.ticker"]}</b>
      <div className="tickwindow">
        {data.quotes.length ? (
          <div className="ticktrack">
            {[0, 1].map((copy) => (
              <div className="tickgroup" key={copy} aria-hidden={copy === 1}>
                {data.quotes.map((quote) => (
                  <span key={quote.symbol}>
                    <strong>{quote.symbol}</strong>{" "}
                    {quote.price.toLocaleString(locale, {
                      maximumFractionDigits: 6,
                    })}{" "}
                    {quote.percent !== null && (
                      <i className={quote.percent >= 0 ? "up" : "down"}>
                        {quote.percent >= 0 ? "▲" : "▼"}{" "}
                        {Math.abs(quote.percent).toLocaleString(locale, {
                          maximumFractionDigits: 2,
                        })}
                        %
                      </i>
                    )}
                  </span>
                ))}
                <span>
                  {data.state === "stale"
                    ? t["mk.cachedUnavailable"]
                    : t["mk.latestQuotes"]}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="quoteempty">
            {data.state === "loading"
              ? t["mk.connecting"]
              : t["mk.feedUnavailable"]}
          </div>
        )}
      </div>
    </div>
  );
}
