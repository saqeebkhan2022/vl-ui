"use client";

import { useEffect, useState } from "react";
import { api, download } from "../lib/api";
import { imageUrl } from "../lib/publicData";

const fields = [
  ["first", "First name", "text"],
  ["last", "Last name", "text"],
  ["email", "Email address", "email"],
  ["mobile", "Mobile number (with country code)", "tel"],
  ["nationality", "Nationality", "text"],
  ["dob", "Date of birth", "date"],
  ["residence", "Country of residence", "text"],
];
const documents = [
  ["f.terms", "/policies/legal/terms-conditions.pdf"],
  ["f.privacy", "/policies/legal/privacy-policy.pdf"],
  ["f.riskD", "/policies/legal/risk-disclosure.pdf"],
  ["f.intro", "/policies/legal/introducer-disclosure.pdf"],
  ["reg.clientAgreementName", "/policies/legal/client-ib-agreement.pdf"],
];

function countryNames(language) {
  if (typeof Intl.DisplayNames !== "function") return [];
  const display = new Intl.DisplayNames(
    [language === "hi" ? "hi-IN" : language || "en"],
    { type: "region" }
  );
  const names = [];
  for (let first = 65; first <= 90; first += 1) {
    for (let second = 65; second <= 90; second += 1) {
      const code = String.fromCharCode(first, second);
      const name = display.of(code);
      if (name && name !== code && !/unknown region/i.test(name)) names.push(name);
    }
  }
  const sortLocale = language === "hi" ? "hi-IN" : language || "en";
  return [...new Set(names)].sort((a, b) => a.localeCompare(b, sortLocale));
}

export default function RegistrationForm({ t, language }) {
  const [step, setStep] = useState(0);
  const [challenge, setChallenge] = useState(null);
  const [now, setNow] = useState(Date.now());
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [broker, setBroker] = useState("");
  const [preview, setPreview] = useState("");
  const [documentPreview, setDocumentPreview] = useState(null);
  const [brokers, setBrokers] = useState([]);
  const [agreed, setAgreed] = useState(false);
  const nationalities = countryNames(language);

  useEffect(() => {
    let live = true;
    api("/brokers")
      .then((rows) => {
        if (live) setBrokers(Array.isArray(rows) ? rows : []);
      })
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  const expiry = challenge ? Math.max(0, Math.ceil((challenge.expires - now) / 1000)) : 0;
  const resend = challenge ? Math.max(0, Math.ceil((challenge.resend - now) / 1000)) : 0;

  async function run(fn) {
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  function setNewChallenge(data) {
    setChallenge({
      ...data,
      expires: Date.now() + data.expiresIn * 1000,
      resend: Date.now() + data.resendIn * 1000,
    });
    setCode("");
    setNow(Date.now());
    setStep(1);
  }

  async function openAgreementPreview(data) {
    const blob = await api("/registration/agreement/pdf", {
      method: "POST",
      body: JSON.stringify(data),
    });
    setDocumentPreview(null);
    setPreview(URL.createObjectURL(blob));
  }

  function deliveryMessage(delivery) {
    if (delivery === "SENT") return t["done.deliverySent"];
    if (delivery === "FAILED") return t["done.deliveryFailed"];
    if (delivery === "DEMO_NOT_SENT") return t["done.deliveryDemo"];
    if (delivery === "SENDING") return t["done.deliverySending"];
    return t["done.deliveryApproved"];
  }

  return (
    <div className="registration">
      <div className="eyebrow">{t["reg.eyebrow"]}</div>
      <h1>{[t["reg.title"], t["otp.title"], t["done.title"]][step]}</h1>
      <div className="steps">
        {[t["reg.step1"], t["reg.step2"], t["reg.step3"]].map((label, index) => (
          <span className={index === step ? "current" : ""} key={label}>
            {index + 1}. {label}
          </span>
        ))}
      </div>
      {error && <p role="alert" className="error">{error}</p>}

      {step === 0 && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const data = Object.fromEntries(new FormData(event.currentTarget));
            data.agree = data.agree === "on";
            run(async () => setNewChallenge(await api("/registration/start", {
              method: "POST",
              body: JSON.stringify(data),
            })));
          }}
        >
          <p>{t["reg.sub"]}</p>
          <div className="formgrid">
            {fields.map(([name, label, type]) => (
              <label key={name}>
                {t[name === "mobile" ? "reg.mobileCode" : `reg.${name}`] || label}
                <input
                  required
                  name={name}
                  type={type}
                  list={name === "nationality" ? "nationality-options" : undefined}
                  maxLength={name === "email" ? 254 : 100}
                  defaultValue={name === "residence" ? t["reg.uae"] : undefined}
                />
              </label>
            ))}
          </div>
          <datalist id="nationality-options">
            {nationalities.map((name) => <option value={name} key={name} />)}
          </datalist>
          <div className="notice">
            <p>
              {t["reg.agree1"]}{" "}
              {documents.map(([name, href], index) => (
                <span key={href}>
                  {index > 0 &&
                    (index === documents.length - 1
                      ? t["common.and"]
                      : ", ")}
                  <button
                    className="legal-document-link"
                    type="button"
                    onClick={() =>
                      setDocumentPreview({ title: t[name], src: href })
                    }
                  >
                    {t[name]}
                  </button>
                </span>
              ))}
              {t["reg.agree2"]}
            </p>
            <button
              className="outline preview-button"
              type="button"
              disabled={busy}
              onClick={(event) => {
                const form = event.currentTarget.form;
                const data = Object.fromEntries(new FormData(form));
                delete data.agree;
                for (const key of Object.keys(data)) if (!data[key]) delete data[key];
                run(() => openAgreementPreview(data));
              }}
            >
              {t["reg.previewPersonalized"]} ↗
            </button>
            <label className="check">
              <input
                type="checkbox"
                required
                name="agree"
                checked={agreed}
                onChange={(event) => setAgreed(event.target.checked)}
              />
              {t["reg.consent"]}
            </label>
          </div>
          <button className="btn" disabled={busy || !agreed}>
            {t["reg.continue"]} →
          </button>
        </form>
      )}

      {step === 1 && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            run(async () => {
              setResult(await api(`/registration/${challenge.id}/verify`, {
                method: "POST",
                body: JSON.stringify({ code }),
              }));
              setStep(2);
            });
          }}
        >
          <p>{t["otp.emailSent"]}</p>
          <label>
            {t["otp.enter"]}
            <input
              autoComplete="one-time-code"
              inputMode="numeric"
              value={code}
              onChange={(event) => setCode(event.target.value.replace(/\D/g, "").slice(0, 6))}
              required
              pattern="[0-9]{6}"
            />
          </label>
          <p>{t["otp.expires"]} {Math.floor(expiry / 60)}:{String(expiry % 60).padStart(2, "0")}</p>
          <button className="btn" disabled={busy || expiry === 0 || code.length !== 6}>
            {t["otp.verify"]}
          </button>
          <div className="actions">
            <button
              type="button"
              disabled={busy || resend > 0}
              onClick={() => run(async () => setNewChallenge(
                await api(`/registration/${challenge.id}/resend`, { method: "POST" }),
              ))}
            >
              {resend ? `${t["otp.resendIn"]} ${resend}s` : t["otp.resend"]}
            </button>
            <button type="button" onClick={() => setStep(0)}>{t["reg.back"]}</button>
          </div>
        </form>
      )}

      {step === 2 && result && (
        <>
          <p>{t["done.reference"]}: <strong>{result.ref}</strong></p>
          <p role="status">{deliveryMessage(result.delivery)}</p>
          <button
            className="btn"
            disabled={busy}
            onClick={() => run(() => download(
              `/registration/${result.id}/pdf`,
              result.receipt,
              result.ref,
            ))}
          >
            {t["done.downloadAgreement"]}
          </button>
          <h2>{t["done.choose"]}</h2>
          <div className="cards">
            {brokers.map((item) => (
              <article key={item.id || item.name}>
                {imageUrl(item.image_url) && (
                  <img
                    className="broker-image"
                    src={imageUrl(item.image_url)}
                    alt={`${item.name} logo`}
                    loading="lazy"
                  />
                )}
                <h3>{item.name}</h3>
                <button
                  disabled={busy}
                  onClick={() => run(async () => {
                    const response = await api(`/registration/${result.id}/broker`, {
                      method: "POST",
                      headers: { Authorization: "Bearer " + result.receipt },
                      body: JSON.stringify({ broker: item.name }),
                    });
                    setBroker(item.name);
                    setResult((previous) => ({
                      ...previous,
                      status: response.status,
                      delivery: response.delivery,
                    }));
                    setStep(0);
                    setChallenge(null);
                    setCode("");
                    setResult(null);
                    setBroker("");
                    setAgreed(false);
                    window.location.assign("/");
                  })}
                >
                  {broker === item.name
                    ? `${t["done.selectedBroker"]} ✓`
                    : t["done.selectBroker"]}
                </button>
              </article>
            ))}
          </div>
          {!brokers.length && <p>{t["done.noBrokers"]}</p>}
          <p>{t["done.completeRegistration"]}</p>
        </>
      )}

      {(preview || documentPreview) && (
        <div
          className="pdf-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={documentPreview?.title || t["registration.agreementPreview"]}
        >
          <section>
            <div className="pdf-toolbar">
              <strong>
                {documentPreview?.title || t["registration.personalizedPreview"]}
              </strong>
              <a
                className="btn"
                href={documentPreview?.src || preview}
                download={documentPreview ? `${documentPreview.title}.pdf` : "Victory-Line-Agreement-Preview.pdf"}
              >
                {t["registration.downloadPdf"]}
              </a>
              <button
                type="button"
                onClick={() => {
                  setPreview("");
                  setDocumentPreview(null);
                }}
              >
                {t["common.close"]} ×
              </button>
            </div>
            <iframe
              src={documentPreview?.src || preview}
              title={documentPreview?.title || t["registration.clientAgreementPdf"]}
            />
          </section>
        </div>
      )}
    </div>
  );
}
