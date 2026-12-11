"use client";

import { useRef, useState } from "react";
import { api } from "../lib/api";

export default function ApplicationForm({ id, t }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [filename, setFilename] = useState("");
  const lock = useRef(false);

  async function submit(event) {
    event.preventDefault();
    if (lock.current) return;
    lock.current = true;
    setBusy(true);
    setError("");

    try {
      const fields = Object.fromEntries(new FormData(event.currentTarget));
      const file = fields.resume;
      if (
        !file ||
        file.size < 8 ||
        file.size > 5 * 1024 * 1024 ||
        (await file.slice(0, 5).text()) !== "%PDF-"
      ) {
        throw new Error(t["car.validPdf"]);
      }

      const resume = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () =>
          resolve(`data:application/pdf;base64,${String(reader.result).split(",")[1]}`);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      delete fields.consent;
      await api(`/careers/${encodeURIComponent(id)}/apply`, {
        method: "POST",
        body: JSON.stringify({
          ...fields,
          mobile: fields.mobile.replace(/[\s()-]/g, ""),
          resume,
        }),
      });
      setDone(true);
    } catch (submitError) {
      setError(submitError.message || t["car.submitError"]);
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }

  return (
    <section id="apply" className="application-panel">
      <h2>{t["car.applyHeading"]}</h2>
      {done ? (
        <p role="status">{t["car.thankYou"]}</p>
      ) : (
        <form onSubmit={submit}>
          <div className="formgrid">
            {[
              ["name", t["car.fullName"], "text", 150],
              ["email", t["reg.email"], "email", 254],
              ["mobile", t["car.mobileCode"], "tel", 24],
              ["nationality", t["reg.nationality"], "text", 100],
              ["location", t["car.currentLocation"], "text", 150],
              ["experience", t["car.relevantExperience"], "text", 150],
            ].map(([name, label, type, maxLength]) => (
              <label key={name}>
                {label}
                <input
                  name={name}
                  type={type}
                  required
                  maxLength={maxLength}
                />
              </label>
            ))}
          </div>
          <label>
            {t["car.coverOptional"]}
            <textarea name="cover_letter" rows={5} maxLength={4000} />
          </label>
          <label>
            {t["car.resumePdf"]}
            <input
              type="file"
              name="resume"
              accept="application/pdf,.pdf"
              required
              onChange={(event) =>
                setFilename(event.target.files?.[0]?.name || "")
              }
            />
          </label>
          {filename && <p>{filename}</p>}
          <label className="check">
            <input type="checkbox" name="consent" required />
            <span>
              {t["car.consent"]}{" "}
              <a href="/privacy-policy">{t["f.privacy"]}</a>.
            </span>
          </label>
          {error && (
            <p role="alert" className="error">
              {error}
            </p>
          )}
          <button className="btn" disabled={busy}>
            {busy ? t["car.submitting"] : `${t["car.submit"]} →`}
          </button>
        </form>
      )}
    </section>
  );
}
