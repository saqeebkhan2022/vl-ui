"use client";

import { useRef } from "react";

const certificateUrl = "/api/cma-license";

export default function Certificate({ label = "View certificate", t = {} }) {
  const ref = useRef(null);
  const title = t["cert.title"] || "CMA licence certificate";

  return (
    <>
      <button className="certlink" onClick={() => ref.current.showModal()}>
        {label}
      </button>
      <dialog
        ref={ref}
        className="certdialog"
        onClick={(event) => {
          if (event.target === ref.current) ref.current.close();
        }}
      >
        <div className="certhead">
          <strong>{title}</strong>
          <div className="cert-head-actions">
            <a href={certificateUrl} target="_blank" rel="noreferrer">
              {t["cert.open"] || "Open official licence PDF"}
            </a>
            <a href={certificateUrl} download>
              {t["cert.download"] || "Download licence PDF"}
            </a>
          </div>
          <button
            aria-label={t["common.close"] || "Close"}
            onClick={() => ref.current.close()}
          >
            ×
          </button>
        </div>
        <iframe
          className="cert-pdf"
          src={`${certificateUrl}#page=1&zoom=page-fit&toolbar=0&navpanes=0`}
          title={title}
        />
      </dialog>
    </>
  );
}
