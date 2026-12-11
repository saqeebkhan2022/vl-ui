"use client";

import { useState } from "react";

function CalculatorInput({ label, value, setValue, step }) {
  return (
    <label>
      {label}
      <input
        type="number"
        min="0"
        step={step}
        value={value}
        onChange={(event) => setValue(Math.max(0, +event.target.value))}
      />
    </label>
  );
}

export default function Calculators({ t }) {
  const [balance, setBalance] = useState(10000);
  const [riskPercent, setRiskPercent] = useState(1);
  const [stopLoss, setStopLoss] = useState(25);
  const [entry, setEntry] = useState(1.1);
  const [exit, setExit] = useState(1.105);
  const [lots, setLots] = useState(0.1);
  const [direction, setDirection] = useState(1);
  const risk = (balance * riskPercent) / 100;

  return (
    <div className="split">
      <article>
        <h3>{t["tc.risk"]} & {t["tc.pos"]}</h3>
        <CalculatorInput
          label={t["tc.balance"]}
          value={balance}
          setValue={setBalance}
        />
        <CalculatorInput
          label={t["tc.riskPct"]}
          value={riskPercent}
          setValue={setRiskPercent}
        />
        <CalculatorInput
          label={t["tc.sl"]}
          value={stopLoss}
          setValue={setStopLoss}
        />
        <strong>
          {t["tc.atRisk"]}: ${risk.toFixed(2)}
        </strong>
        <p>
          {t["tc.size"]}:{" "}
          {stopLoss > 0 ? (risk / (stopLoss * 10)).toFixed(3) : "—"}{" "}
          {t["tc.lots"].toLowerCase()}
        </p>
      </article>
      <article>
        <h3>{t["tc.pl"]}</h3>
        <label>
          {t["tc.dir"]}
          <select
            value={direction}
            onChange={(event) => setDirection(+event.target.value)}
          >
            <option value={1}>{t["tc.buy"]}</option>
            <option value={-1}>{t["tc.sell"]}</option>
          </select>
        </label>
        <CalculatorInput
          label={t["tc.entry"]}
          value={entry}
          setValue={setEntry}
          step="any"
        />
        <CalculatorInput
          label={t["tc.exit"]}
          value={exit}
          setValue={setExit}
          step="any"
        />
        <CalculatorInput
          label={t["tc.lots"]}
          value={lots}
          setValue={setLots}
          step="any"
        />
        <strong>
          {t["tc.result"]}: ${((exit - entry) * lots * 100000 * direction).toFixed(2)}
        </strong>
      </article>
    </div>
  );
}
