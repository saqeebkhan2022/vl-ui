"use client";

import { useState } from "react";
import Link from "next/link";
import ArticleCards from "./ArticleCards";

const languageNames = { en: "English", ar: "العربية", hi: "हिन्दी" };

export default function DirectoryFilters({
  rows,
  kind,
  language = "en",
  t,
}) {
  const jobs = kind === "careers";
  const [search, setSearch] = useState("");
  const [first, setFirst] = useState(jobs ? "" : language);
  const [second, setSecond] = useState("");
  const [third, setThird] = useState("");
  const keys = jobs ? ["location", "dept", "type"] : ["language", "tags"];

  const values = (key) =>
    [
      ...new Set(
        rows
          .flatMap((row) =>
            Array.isArray(row[key]) ? row[key] : [row[key]]
          )
          .filter(Boolean)
      ),
    ].sort();

  const matches = (row, key, value) =>
    !value ||
    (Array.isArray(row[key])
      ? row[key].includes(value)
      : row[key] === value);

  const filtered = rows.filter(
    (row) =>
      [
        row.title,
        row.description,
        row.summary,
        row.dept,
        row.location,
        ...(row.tags || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase().trim()) &&
      matches(row, keys[0], first) &&
      matches(row, keys[1], second) &&
      (!jobs || matches(row, keys[2], third))
  );

  function select(label, key, value, update) {
    return (
      <label>
        {label}
        <select value={value} onChange={(event) => update(event.target.value)}>
          <option value="">{t["filter.all"]}</option>
          {values(key).map((option) => (
            <option key={option} value={option}>
              {languageNames[option] || option}
            </option>
          ))}
        </select>
      </label>
    );
  }

  const count = filtered.length.toLocaleString(
    language === "ar" ? "ar" : language === "hi" ? "hi-IN" : "en-US"
  );

  return (
    <>
      <div className="directory-filters">
        <label>
          {t["filter.search"]}
          <input
            type="search"
            placeholder={
              jobs ? t["filter.searchVacancies"] : t["filter.searchArticles"]
            }
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        {select(
          jobs ? t["filter.location"] : t["filter.language"],
          keys[0],
          first,
          setFirst
        )}
        {select(
          jobs ? t["filter.department"] : t["filter.topic"],
          keys[1],
          second,
          setSecond
        )}
        {jobs &&
          select(t["filter.employment"], keys[2], third, setThird)}
        <button
          className="filter-clear"
          onClick={() => {
            setSearch("");
            setFirst("");
            setSecond("");
            setThird("");
          }}
        >
          {t["filter.clear"]}
        </button>
      </div>
      <p className="result-count" aria-live="polite">
        {count} {jobs ? t["filter.vacancies"] : t["filter.articles"]}
      </p>
      {jobs ? (
        <div className="joblist">
          {filtered.map((job) => (
            <article key={job.id}>
              <div>
                <div className="eyebrow">
                  {job.dept} · {job.type}
                </div>
                <h3>
                  <Link href={`/careers/${job.id}`}>{job.title}</Link>
                </h3>
                <p>
                  {job.summary?.slice(0, 220)}
                  {job.summary?.length > 220 ? "…" : ""}
                </p>
                <small>
                  {[
                    job.location,
                    job.workplace,
                    job.posted && `${t["car.posted"]} ${job.posted}`,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </small>
              </div>
              <Link className="btn" href={`/careers/${job.id}`}>
                {t["filter.viewApply"]} →
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <ArticleCards rows={filtered} t={t} language={language} />
      )}
      {!filtered.length && (
        <div className="empty-content">
          {jobs ? t["filter.noVacancies"] : t["filter.noArticles"]}{" "}
          {t["filter.tryChange"]}
        </div>
      )}
    </>
  );
}
