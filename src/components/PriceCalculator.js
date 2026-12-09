"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Icon from "./Icon";
import { rateCard, visitCharge } from "@/data/services";

const wiringTypes = [
  { id: "new", label: "Nayi concealed wiring", rate: 22 },
  { id: "rewire", label: "Purane ghar ki rewiring", rate: 18 },
  { id: "commercial", label: "Dukaan / office", rate: 25 },
];

const inr = (n) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const pointItems = rateCard
  .flatMap((g) => g.items)
  .filter(([, , unit]) => unit.startsWith("per") && !unit.includes("sq.ft") && !unit.includes("metre"));

export default function PriceCalculator() {
  const [tab, setTab] = useState("wiring");
  const [sqft, setSqft] = useState(1200);
  const [type, setType] = useState("new");
  const [qty, setQty] = useState({});

  const wiring = useMemo(() => {
    const t = wiringTypes.find((w) => w.id === type);
    const low = sqft * t.rate;
    return { low, high: low * 1.25 };
  }, [sqft, type]);

  const itemsTotal = useMemo(
    () => pointItems.reduce((sum, [name, price]) => sum + (qty[name] || 0) * price, 0),
    [qty]
  );
  const hasItems = itemsTotal > 0;

  const bump = (name, d) => setQty((q) => ({ ...q, [name]: Math.max(0, (q[name] || 0) + d) }));

  return (
    <div className="card overflow-hidden">
      <div className="grid grid-cols-2 border-b border-line p-1.5" role="tablist">
        {[
          ["wiring", "Poore ghar ki wiring"],
          ["items", "Chhote kaam"],
        ].map(([id, label]) => (
          <button
            key={id}
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
              tab === id ? "bg-gold-400 text-ink" : "text-mist hover:text-snow"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "wiring" ? (
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-2">
          <div className="space-y-7">
            <div>
              <p className="mb-3 text-sm font-semibold">Wiring ka type</p>
              <div className="grid gap-2">
                {wiringTypes.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setType(w.id)}
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm transition ${
                      type === w.id ? "border-gold-400 bg-gold-400/10" : "border-white/10 hover:border-white/25"
                    }`}
                  >
                    <span className="font-medium">{w.label}</span>
                    <span className="text-gold-300">₹{w.rate}/sq.ft</span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-3 flex items-baseline justify-between">
                <label htmlFor="sqft" className="text-sm font-semibold">Ghar ka area (covered)</label>
                <span className="font-display text-lg font-semibold text-gold-300">{sqft.toLocaleString("en-IN")} sq.ft</span>
              </div>
              <input
                id="sqft"
                type="range"
                min={300}
                max={6000}
                step={50}
                value={sqft}
                onChange={(e) => setSqft(Number(e.target.value))}
                className="w-full accent-[#f5c044]"
              />
              <div className="mt-2 flex justify-between text-xs text-mist">
                <span>300</span><span>1 BHK ~ 600</span><span>3 BHK ~ 1500</span><span>6000</span>
              </div>
            </div>
          </div>

          <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-gold-400/25 bg-gradient-to-br from-gold-400/15 via-transparent to-transparent p-6 sm:p-8">
            <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gold-400/20 blur-3xl" />
            <div className="relative">
              <p className="text-sm text-mist">Andazan labour kharcha</p>
              <p className="h-display mt-2 text-4xl text-gold-gradient sm:text-5xl">
                {inr(wiring.low)} – {inr(wiring.high)}
              </p>
              <ul className="mt-6 space-y-2.5 text-sm text-snow/85">
                {["Free site visit aur point layout", "Likhit quote, koi chhupa charge nahi", "30 din service guarantee"].map((t) => (
                  <li key={t} className="flex items-center gap-2.5">
                    <Icon name="check" className="h-4 w-4 text-gold-400" strokeWidth={2.4} /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative mt-8">
              <Link href={`/booking?service=${type === "rewire" ? "rewiring" : type === "commercial" ? "commercial-wiring" : "house-wiring"}`} className="btn-gold w-full">
                Free Site Visit Book Karein
              </Link>
              <p className="mt-3 text-center text-xs text-mist">Material (wire, pipe, MCB, switch) alag. Final rate site dekh kar.</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.4fr_1fr]">
          <ul className="divide-y divide-line">
            {pointItems.map(([name, price, unit]) => (
              <li key={name} className="flex items-center justify-between gap-4 py-3.5">
                <div>
                  <p className="text-sm font-medium">{name}</p>
                  <p className="text-xs text-mist">{inr(price)} {unit}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => bump(name, -1)} aria-label={`${name} kam karein`} className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-lg hover:border-gold-400/60">−</button>
                  <span className="w-6 text-center font-display font-semibold" aria-live="polite">{qty[name] || 0}</span>
                  <button type="button" onClick={() => bump(name, 1)} aria-label={`${name} badhayein`} className="grid h-9 w-9 place-items-center rounded-full bg-gold-400/15 text-lg text-gold-300 hover:bg-gold-400 hover:text-ink">+</button>
                </div>
              </li>
            ))}
          </ul>
          <div className="h-fit rounded-3xl border border-gold-400/25 bg-gold-400/10 p-6 lg:sticky lg:top-28">
            <p className="text-sm text-mist">Andazan total (labour)</p>
            <p className="h-display mt-2 text-4xl text-gold-gradient">{inr(hasItems ? itemsTotal : 0)}</p>
            <p className="mt-2 text-xs text-mist">
              + visiting charge {inr(visitCharge)} (kaam karwane par adjust). Spare parts alag.
            </p>
            <Link href="/booking" className="btn-gold mt-6 w-full">Ye kaam Book Karein</Link>
          </div>
        </div>
      )}
    </div>
  );
}
