"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLang } from "@/lib/LanguageContext";
import type { Bi } from "@/lib/site";

const L = (mn: string, en: string): Bi => ({ mn, en });

// swimlane process map linked to the data model: each step lists the tables
// it reads/writes, so clicking a step lights them up in the table grid below.
const LANES: Bi[] = [L("Ресепшн", "Reception"), L("Эмч", "Doctor"), L("Касс · Эзэн", "Cashier · Owner")];

const STEPS: { name: Bi; lane: number; tables: string[] }[] = [
  { name: L("Цаг захиалга", "Booking"), lane: 0, tables: ["clients", "bookings", "services", "staff_schedules"] },
  { name: L("Ирсэн", "Arrival"), lane: 0, tables: ["bookings", "visits"] },
  { name: L("Үзлэг · эмчилгээ", "Visit · treatment"), lane: 1, tables: ["visits", "treatments", "consents", "client_photos"] },
  { name: L("Багц ашиглах", "Use package"), lane: 0, tables: ["credit_balances", "credit_transactions"] },
  { name: L("Төлбөр", "Payment"), lane: 2, tables: ["payments", "payment_accounts"] },
  { name: L("Касс хаалт", "Cash closing"), lane: 2, tables: ["daily_closings", "payments"] },
  { name: L("Цалин · тайлан", "Salary · reports"), lane: 2, tables: ["treatments", "staff", "clinic_settings"] },
];

const TABLES = [
  "clients", "bookings", "services", "staff_schedules", "visits", "treatments", "consents",
  "client_photos", "credit_balances", "credit_transactions", "payments", "payment_accounts",
  "daily_closings", "staff", "clinic_settings",
];

const W = 700;
const H = 240;
const X = (i: number) => ((i + 0.5) / STEPS.length) * W;
const Y = (lane: number) => ((lane + 0.5) / LANES.length) * H;

export default function Flow() {
  const { t } = useLang();
  const [active, setActive] = useState(2);
  const lit = new Set(STEPS[active].tables);

  return (
    <div>
      <div className="overflow-x-auto pb-2">
        <div className="relative min-w-[720px]" style={{ height: H }}>
          {/* lanes */}
          {LANES.map((lane, i) => (
            <div
              key={i}
              className={`absolute inset-x-0 flex items-start border-line/10 ${i ? "border-t" : ""}`}
              style={{ top: `${(i / LANES.length) * 100}%`, height: `${100 / LANES.length}%` }}
            >
              <span className="label mt-1.5 pl-1">{t(lane)}</span>
            </div>
          ))}

          {/* elbow connectors */}
          <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden>
            {STEPS.slice(1).map((s, k) => {
              const a = STEPS[k];
              const x1 = X(k), y1 = Y(a.lane), x2 = X(k + 1), y2 = Y(s.lane), xm = (x1 + x2) / 2;
              const passed = k + 1 <= active;
              return (
                <path
                  key={k}
                  d={`M${x1} ${y1} H${xm} V${y2} H${x2}`}
                  fill="none"
                  strokeWidth={2}
                  strokeDasharray={passed ? undefined : "4 4"}
                  vectorEffect="non-scaling-stroke"
                  className={passed ? "stroke-tint" : "stroke-line/25"}
                />
              );
            })}
          </svg>

          {/* nodes */}
          {STEPS.map((s, i) => {
            const on = i === active;
            return (
              <button
                key={i}
                onClick={() => setActive(i)}
                aria-pressed={on}
                className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl border px-3 py-2 text-caption-1 font-semibold transition-all duration-300 ease-ios ${
                  on ? "scale-110 border-tint bg-widget shadow-widget" : "border-line/10 bg-widget hover:border-line/30"
                }`}
                style={{ left: `${(X(i) / W) * 100}%`, top: `${(Y(s.lane) / H) * 100}%` }}
              >
                <span className="mr-1 font-mono text-caption-2 text-muted">{i + 1}</span>
                {t(s.name)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-widget/80 p-4">
        <div className="label">{t(L("Ашиглагдах хүснэгтүүд", "Tables touched"))}</div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {TABLES.map((tb) => (
            <motion.span
              key={tb}
              animate={{ opacity: lit.has(tb) ? 1 : 0.35 }}
              className={`rounded-md px-2 py-1 font-mono text-caption-2 transition-colors ${
                lit.has(tb) ? "bg-tint text-white" : "bg-inset text-ink-2"
              }`}
            >
              {tb}
            </motion.span>
          ))}
          <span className="rounded-md px-2 py-1 font-mono text-caption-2 text-muted">+6</span>
        </div>
      </div>
    </div>
  );
}
