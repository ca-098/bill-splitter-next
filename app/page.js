"use client";

import { useState } from "react";
import ThemeButton from "./ThemeButton";

const TIP_PRESETS = ["0", "15", "18", "20"];
const MAX_PEOPLE = 100;

const money = (cents) =>
  (cents / 100).toLocaleString("en-US", { style: "currency", currency: "USD" });

// Returns the number typed, or null if it is not a plain amount within range.
function parseAmount(text, max) {
  const t = text.trim();
  if (t === "") return 0;
  if (!/^(\d+\.?\d{0,2}|\.\d{1,2})$/.test(t)) return null;
  return Number(t) <= max ? Number(t) : null;
}

export default function Home() {
  const [bill, setBill] = useState("");
  const [tip, setTip] = useState("18");
  const [people, setPeople] = useState(2);

  const billValue = parseAmount(bill, 1000000);
  const tipValue = parseAmount(tip, 100);
  const valid = billValue !== null && tipValue !== null;

  // Work in whole cents so the shares always add up to the total.
  const billCents = valid ? Math.round(billValue * 100) : 0;
  const tipCents = valid
    ? Math.round((billCents * Math.round(tipValue * 100)) / 10000)
    : 0;
  const total = billCents + tipCents;
  const share = Math.floor(total / people);
  const extra = total % people;

  return (
    <main>
      <header>
        <h1>Bill Splitter</h1>
        <ThemeButton />
      </header>

      <label htmlFor="bill">Bill total ($)</label>
      <input
        id="bill"
        inputMode="decimal"
        autoComplete="off"
        placeholder="0.00"
        value={bill}
        onChange={(e) => setBill(e.target.value)}
        aria-invalid={billValue === null}
        aria-describedby="bill-error"
      />
      <p id="bill-error" className="error" role="alert">
        {billValue === null && "Enter an amount like 45.50, up to 1000000."}
      </p>

      <label htmlFor="tip">Tip (%)</label>
      <div className="row">
        {TIP_PRESETS.map((p) => (
          <button key={p} aria-pressed={tip === p} onClick={() => setTip(p)}>
            {p}%
          </button>
        ))}
        <input
          id="tip"
          inputMode="decimal"
          autoComplete="off"
          value={tip}
          onChange={(e) => setTip(e.target.value)}
          aria-invalid={tipValue === null}
          aria-describedby="tip-error"
        />
      </div>
      <p id="tip-error" className="error" role="alert">
        {tipValue === null && "Enter a tip from 0 to 100."}
      </p>

      <span className="label" id="people">People</span>
      <div className="stepper" role="group" aria-labelledby="people">
        <button
          aria-label="Remove a person"
          disabled={people === 1}
          onClick={() => setPeople((n) => Math.max(1, n - 1))}
        >
          −
        </button>
        <output>{people}</output>
        <button
          aria-label="Add a person"
          disabled={people === MAX_PEOPLE}
          onClick={() => setPeople((n) => Math.min(MAX_PEOPLE, n + 1))}
        >
          +
        </button>
      </div>

      <section aria-live="polite">
        <p className="line"><span>Tip</span><span>{valid ? money(tipCents) : "–"}</span></p>
        <p className="line"><span>Total</span><span>{valid ? money(total) : "–"}</span></p>
        <p className="line each"><span>Each person pays</span><span>{valid ? money(share) : "–"}</span></p>
        {valid && extra > 0 && (
          <p className="note">
            {extra === 1 ? "1 person pays" : `${extra} people pay`} one cent more to cover the total.
          </p>
        )}
      </section>
    </main>
  );
}
