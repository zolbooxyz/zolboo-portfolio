"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarPlus, Check, DoorOpen, RotateCcw, Stethoscope, Wallet, Lock, type LucideIcon } from "lucide-react";
import Widget, { WidgetTitle } from "@/components/Widget";
import { motionTokens } from "@/lib/motion";
import { useLang } from "@/lib/LanguageContext";
import type { Bi } from "@/lib/site";

// "A day at the clinic": the visitor runs the real flow (booking → arrival →
// treatment → payment → cash closing) and watches the database fill up.
// Business rules mirror ~/Projects/emneleg (app/actions/treatments.ts,
// lib/data/closings.ts). Names, services and prices are SAMPLE data.

const L = (mn: string, en: string): Bi => ({ mn, en });
const money = (n: number) => `${n.toLocaleString("en-US")}₮`;

type Service = { id: string; name: Bi; price: number; followup: number | null };
const SERVICES: Service[] = [
  { id: "s_laser", name: L("Лазер эмчилгээ", "Laser treatment"), price: 150000, followup: 28 },
  { id: "s_facial", name: L("Нүүр цэвэрлэгээ", "Facial cleanse"), price: 90000, followup: 30 },
  { id: "s_consult", name: L("Зөвлөгөө", "Consultation"), price: 30000, followup: null },
];
// sample clients; the second one owns a laser package
const CLIENTS = [
  { id: "c_saraa", name: "Сараа", pkg: false },
  { id: "c_nomin", name: "Номин", pkg: true },
  { id: "c_anu", name: "Ану", pkg: false },
];
const PKG_SERVICE = "s_laser";

type Row = Record<string, string | number>;
type Db = Record<
  "bookings" | "visits" | "treatments" | "credit_transactions" | "follow_ups" | "payments" | "daily_closings",
  Row[]
>;
const EMPTY: Db = { bookings: [], visits: [], treatments: [], credit_transactions: [], follow_ups: [], payments: [], daily_closings: [] };
const COLS: Record<keyof Db, string[]> = {
  bookings: ["id", "client_id", "service_id", "status"],
  visits: ["id", "booking_id", "client_id"],
  treatments: ["id", "service_id", "price", "list_price"],
  credit_transactions: ["id", "treatment_id", "delta", "reason"],
  follow_ups: ["id", "client_id", "treatment_id", "due_in"],
  payments: ["id", "treatment_id", "amount", "method"],
  daily_closings: ["id", "expected_cash", "counted_cash", "expected_card", "expected_transfer"],
};

type Stage = "book" | "arrive" | "treat" | "pay" | "next" | "closed";
const STAGES: { id: Stage; icon: LucideIcon; lane: Bi; name: Bi }[] = [
  { id: "book", icon: CalendarPlus, lane: L("Ресепшн", "Reception"), name: L("Цаг захиалах", "Book") },
  { id: "arrive", icon: DoorOpen, lane: L("Ресепшн", "Reception"), name: L("Ирсэн", "Arrive") },
  { id: "treat", icon: Stethoscope, lane: L("Эмч", "Doctor"), name: L("Эмчилгээ", "Treat") },
  { id: "pay", icon: Wallet, lane: L("Касс", "Cashier"), name: L("Төлбөр", "Pay") },
  { id: "next", icon: Lock, lane: L("Касс", "Cashier"), name: L("Касс хаах", "Close day") },
];

const T = {
  title: L("Эмнэлгийн нэг өдөр", "A day at the clinic"),
  sample: L("Жишээ өгөгдөл", "Sample data"),
  intro: L(
    "Ресепшн, эмч, касс гурвын үүргийг өөрөө гүйцэтгээд өгөгдлийн сан хэрхэн дүүрч байгааг хараарай.",
    "Play reception, doctor and cashier yourself, and watch the database fill up.",
  ),
  client: L("Үйлчлүүлэгч", "Client"),
  pkgLeft: L("Лазер багц · үлдэгдэл", "Laser package · left"),
  pickService: L("Үйлчилгээ сонгох", "Pick a service"),
  arrive: L("Ирлээ гэж тэмдэглэх", "Mark as arrived"),
  treat: L("Эмчилгээ бүртгэх", "Record treatment"),
  payWith: L("Төлбөрийн хэлбэр", "Pay with"),
  methods: { cash: L("Бэлэн", "Cash"), card: L("Карт", "Card"), transfer: L("Шилжүүлэг", "Transfer") },
  due: L("Төлөх дүн", "Amount due"),
  nextClient: L("Дараагийн үйлчлүүлэгч", "Next client"),
  closeDay: L("Касс хаах", "Close the day"),
  counted: L("Тоолсон бэлэн мөнгө", "Cash counted"),
  expected: L("Системийн тооцоо", "System expects"),
  diff: L("Зөрүү", "Difference"),
  done: L("Өдөр хаагдлаа", "Day closed"),
  restart: L("Дахин эхлэх", "Start over"),
  db: L("Өгөгдлийн сан", "Database"),
  rows: L("мөр", "rows"),
  sql: L("Сүүлийн query", "Last query"),
  rule: L("Бизнесийн дүрэм", "Business rule"),
};

const RULES: Partial<Record<Stage | "pkg" | "free", Bi>> = {
  arrive: L(
    "Захиалга “arrived” болж, тусдаа visit үүснэ. Захиалгагүй ирсэн хүнд ч visit нээж болно.",
    "The booking turns “arrived” and a separate visit opens. Walk-ins get a visit too.",
  ),
  treat: L(
    "Үйлчилгээ дараагийн үзлэгийн хугацаатай бол follow-up автоматаар үүснэ.",
    "If the service has a follow-up interval, a follow-up is created automatically.",
  ),
  pkg: L(
    "Тохирох багц байвал автоматаар 1 удаа хасагдаж, эмчилгээний үнэ 0 болно. Жагсаалтын үнэ тайланд хадгалагдана.",
    "A matching package is used automatically: −1 session, treatment price 0. The list price stays for reports.",
  ),
  free: L("Багцаар төлөгдсөн тул төлбөр үүсэхгүй.", "Paid by package, so no payment row is created."),
  next: L(
    "Касс хаалтад цуцлагдсан болон багцын (credit) төлбөр тооцогдохгүй. Зөрүүг тэмдэглэнэ.",
    "Cash closing ignores voided and package (credit) payments, and records any difference.",
  ),
};

export default function ClinicSim() {
  const { t } = useLang();
  const [db, setDb] = useState<Db>(EMPTY);
  const [stage, setStage] = useState<Stage>("book");
  const [ci, setCi] = useState(0); // client index
  const [left, setLeft] = useState(6); // package sessions left
  const [cur, setCur] = useState<{ svc?: Service; b?: string; v?: string; tr?: string; due?: number }>({});
  const [sql, setSql] = useState<string[]>([]);
  const [fresh, setFresh] = useState<Set<string>>(new Set());
  const [rule, setRule] = useState<Bi | null>(null);
  const [counted, setCounted] = useState<number | null>(null);

  const client = CLIENTS[ci % CLIENTS.length];
  const n = (k: keyof Db) => db[k].length + 1;
  const time = `${10 + ci}:00`;

  const write = (changes: Partial<Db>, updates: { table: keyof Db; id: string; patch: Row }[], queries: string[]) => {
    setDb((d) => {
      const next = { ...d };
      for (const [k, rows] of Object.entries(changes) as [keyof Db, Row[]][]) next[k] = [...d[k], ...rows];
      for (const u of updates) next[u.table] = next[u.table].map((r) => (r.id === u.id ? { ...r, ...u.patch } : r));
      return next;
    });
    setFresh(new Set([...Object.values(changes).flat().map((r) => String(r.id)), ...updates.map((u) => u.id)]));
    setSql(queries);
  };

  const book = (svc: Service) => {
    const id = `b${n("bookings")}`;
    write(
      { bookings: [{ id, client_id: client.id, service_id: svc.id, scheduled_at: time, status: "booked" }] },
      [],
      [`insert into bookings (client_id, service_id, scheduled_at, status)\n  values ('${client.id}', '${svc.id}', '${time}', 'booked');`],
    );
    setCur({ svc, b: id });
    setRule(null);
    setStage("arrive");
  };

  const arrive = () => {
    const v = `v${n("visits")}`;
    write(
      { visits: [{ id: v, booking_id: cur.b!, client_id: client.id }] },
      [{ table: "bookings", id: cur.b!, patch: { status: "arrived" } }],
      [
        `update bookings set status = 'arrived' where id = '${cur.b}';`,
        `insert into visits (booking_id, client_id) values ('${cur.b}', '${client.id}');`,
      ],
    );
    setCur((c) => ({ ...c, v }));
    setRule(RULES.arrive!);
    setStage("treat");
  };

  const treat = () => {
    const svc = cur.svc!;
    const usePkg = client.pkg && svc.id === PKG_SERVICE && left > 0;
    const tr = `t${n("treatments")}`;
    const price = usePkg ? 0 : svc.price;
    const changes: Partial<Db> = { treatments: [{ id: tr, visit_id: cur.v!, service_id: svc.id, price, list_price: svc.price }] };
    const q = [`insert into treatments (visit_id, service_id, price, list_price)\n  values ('${cur.v}', '${svc.id}', ${price}, ${svc.price});`];
    if (usePkg) {
      changes.credit_transactions = [{ id: `ct${n("credit_transactions")}`, treatment_id: tr, delta: -1, reason: "used" }];
      q.push(`insert into credit_transactions (treatment_id, delta, reason)\n  values ('${tr}', -1, 'used');`);
      setLeft((l) => l - 1);
    }
    if (svc.followup) {
      changes.follow_ups = [{ id: `f${n("follow_ups")}`, client_id: client.id, treatment_id: tr, due_in: `+${svc.followup}d` }];
      q.push(`insert into follow_ups (client_id, treatment_id, due_date)\n  values ('${client.id}', '${tr}', current_date + ${svc.followup});`);
    }
    write(changes, [], q);
    setCur((c) => ({ ...c, tr, due: price }));
    setRule(usePkg ? RULES.pkg! : svc.followup ? RULES.treat! : null);
    setStage("pay");
  };

  const pay = (method: "cash" | "card" | "transfer") => {
    write(
      { payments: [{ id: `p${n("payments")}`, treatment_id: cur.tr!, amount: cur.due!, method }] },
      [],
      [`insert into payments (treatment_id, amount, method)\n  values ('${cur.tr}', ${cur.due}, '${method}');`],
    );
    setRule(null);
    setStage("next");
  };

  const skipPay = () => {
    setSql([`-- ${t(RULES.free!)}`]);
    setFresh(new Set());
    setRule(RULES.free!);
    setStage("next");
  };

  const totals = (m: string) => db.payments.filter((p) => p.method === m).reduce((s, p) => s + Number(p.amount), 0);
  const expectedCash = totals("cash");

  const closeDay = () => {
    const c = counted ?? expectedCash;
    write(
      {
        daily_closings: [
          { id: "dc1", expected_cash: expectedCash, counted_cash: c, expected_card: totals("card"), expected_transfer: totals("transfer") },
        ],
      },
      [],
      [
        `-- expected = sum(payments) where voided_at is null and method <> 'credit'`,
        `insert into daily_closings (business_date, expected_cash, counted_cash, expected_card, expected_transfer)\n  values (current_date, ${expectedCash}, ${c}, ${totals("card")}, ${totals("transfer")});`,
      ],
    );
    setRule(RULES.next!);
    setStage("closed");
  };

  const reset = () => {
    setDb(EMPTY);
    setStage("book");
    setCi(0);
    setLeft(6);
    setCur({});
    setSql([]);
    setFresh(new Set());
    setRule(null);
    setCounted(null);
  };

  const stageIdx = stage === "closed" ? STAGES.length : STAGES.findIndex((s) => s.id === stage);
  const btn = "press rounded-tile bg-tint px-4 py-3 text-body font-medium text-white hover:brightness-110";

  return (
    <Widget index={3} className="mt-4 p-5 md:p-7">
      <WidgetTitle tint="text-green" right={t(T.sample)}>
        {t(T.title)}
      </WidgetTitle>
      <p className="mt-2 text-subhead text-ink-2">{t(T.intro)}</p>

      {/* stepper (swimlane order) */}
      <ol className="mt-5 grid grid-cols-5 gap-1.5">
        {STAGES.map((s, i) => {
          const Icon = s.icon;
          const on = i === stageIdx;
          const past = i < stageIdx;
          return (
            <li
              key={s.id}
              className={`rounded-tile px-2 py-2 text-center transition-colors ${on ? "bg-tint/15 text-tint" : past ? "text-green" : "text-muted"}`}
            >
              <span className="mx-auto grid h-7 w-7 place-items-center">
                {past ? <Check size={18} strokeWidth={2.6} /> : <Icon size={18} />}
              </span>
              <div className="mt-0.5 truncate text-caption-1 font-semibold">{t(s.name)}</div>
              <div className="truncate text-caption-2 opacity-80">{t(s.lane)}</div>
            </li>
          );
        })}
      </ol>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1.35fr]">
        {/* action panel */}
        <div className="min-w-0">
          <div className="rounded-tile bg-inset p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-caption-1 text-muted">
                  {t(T.client)} · {time}
                </div>
                <div className="text-title-3 font-bold">{client.name}</div>
              </div>
              {client.pkg && (
                <span className="rounded-full bg-purple/15 px-2.5 py-1 text-footnote font-semibold text-purple">
                  {t(T.pkgLeft)}: <span className="tabular">{left}</span>
                </span>
              )}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={stage}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={motionTokens.fade}
                className="mt-4"
              >
                {stage === "book" && (
                  <div className="space-y-2">
                    <div className="label">{t(T.pickService)}</div>
                    {SERVICES.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => book(s)}
                        className="press-row flex w-full items-center justify-between rounded-tile bg-widget px-4 py-3 text-left transition-colors hover:bg-fill/20"
                      >
                        <span className="text-body font-medium">{t(s.name)}</span>
                        <span className="tabular text-subhead text-ink-2">{money(s.price)}</span>
                      </button>
                    ))}
                  </div>
                )}
                {stage === "arrive" && (
                  <button onClick={arrive} className={`${btn} w-full`}>
                    {t(T.arrive)}
                  </button>
                )}
                {stage === "treat" && (
                  <button onClick={treat} className={`${btn} w-full`}>
                    {t(T.treat)} · {t(cur.svc!.name)}
                  </button>
                )}
                {stage === "pay" &&
                  (cur.due ? (
                    <div>
                      <div className="flex items-baseline justify-between">
                        <span className="label">{t(T.due)}</span>
                        <span className="tabular text-title-2 font-bold">{money(cur.due)}</span>
                      </div>
                      <div className="label mt-3">{t(T.payWith)}</div>
                      <div className="mt-2 grid grid-cols-3 gap-2">
                        {(["cash", "card", "transfer"] as const).map((m) => (
                          <button key={m} onClick={() => pay(m)} className="press rounded-tile bg-widget py-3 text-subhead font-medium hover:bg-fill/20">
                            {t(T.methods[m])}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <button onClick={skipPay} className={`${btn} w-full`}>
                      {t(RULES.free!)} →
                    </button>
                  ))}
                {stage === "next" && (
                  <div className="space-y-3">
                    <button
                      onClick={() => {
                        setCi((i) => i + 1);
                        setCur({});
                        setRule(null);
                        setStage("book");
                      }}
                      className="press-row w-full rounded-tile bg-widget px-4 py-3 text-body font-medium text-tint hover:bg-fill/20"
                    >
                      {t(T.nextClient)} →
                    </button>
                    <div className="rounded-tile bg-widget p-3">
                      <div className="flex justify-between text-subhead">
                        <span className="text-ink-2">{t(T.expected)}</span>
                        <span className="tabular font-semibold">{money(expectedCash)}</span>
                      </div>
                      <label className="mt-2 flex items-center justify-between gap-3 text-subhead">
                        <span className="text-ink-2">{t(T.counted)}</span>
                        <input
                          type="number"
                          step={1000}
                          value={counted ?? expectedCash}
                          onChange={(e) => setCounted(Number(e.target.value))}
                          className="tabular w-32 rounded-lg bg-inset px-2 py-1 text-right font-semibold outline-none focus:ring-2 focus:ring-tint"
                        />
                      </label>
                      <button onClick={closeDay} className={`${btn} mt-3 w-full`}>
                        {t(T.closeDay)}
                      </button>
                    </div>
                  </div>
                )}
                {stage === "closed" && (
                  <div>
                    <div className="flex items-center gap-2 text-title-3 font-bold text-green">
                      <Check size={20} strokeWidth={3} /> {t(T.done)}
                    </div>
                    <div className="mt-2 flex justify-between text-subhead">
                      <span className="text-ink-2">{t(T.diff)}</span>
                      <span className={`tabular font-semibold ${(counted ?? expectedCash) - expectedCash ? "text-red" : "text-green"}`}>
                        {money((counted ?? expectedCash) - expectedCash)}
                      </span>
                    </div>
                    <button onClick={reset} className="mt-4 inline-flex items-center gap-1.5 text-subhead font-medium text-tint">
                      <RotateCcw size={15} /> {t(T.restart)}
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <AnimatePresence>
            {rule && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={motionTokens.fade}
                className="mt-3 rounded-tile border border-orange/40 bg-orange/10 p-3"
              >
                <div className="text-caption-1 font-semibold text-orange">{t(T.rule)}</div>
                <p className="mt-0.5 text-footnote leading-snug">{t(rule)}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {sql.length > 0 && (
            <div className="mt-3">
              <div className="label mb-1">{t(T.sql)}</div>
              <pre className="overflow-x-auto rounded-tile bg-inset p-3 font-mono text-caption-1 leading-relaxed text-ink-2">
                {sql.join("\n")}
              </pre>
            </div>
          )}
        </div>

        {/* database */}
        <div className="min-w-0">
          <div className="label mb-2">{t(T.db)}</div>
          <div className="grid gap-2 sm:grid-cols-2">
            {(Object.keys(COLS) as (keyof Db)[]).map((k) => {
              const rows = db[k];
              const hot = rows.some((r) => fresh.has(String(r.id)));
              return (
                <div
                  key={k}
                  className={`overflow-hidden rounded-tile bg-inset transition-shadow duration-500 ${hot ? "ring-2 ring-tint" : ""} ${k === "daily_closings" ? "sm:col-span-2" : ""}`}
                >
                  <div className="flex items-center justify-between px-3 py-2">
                    <span className={`font-mono text-caption-1 font-semibold ${rows.length ? "text-ink" : "text-muted"}`}>{k}</span>
                    <span className="tabular text-caption-2 text-muted">
                      {rows.length} {t(T.rows)}
                    </span>
                  </div>
                  {rows.length > 0 && (
                    <div className="overflow-x-auto border-t border-line/30">
                      <table className="w-full font-mono text-caption-2">
                        <thead className="text-muted">
                          <tr>
                            {COLS[k].map((c) => (
                              <th key={c} className="whitespace-nowrap px-2 py-1 text-left font-medium">
                                {c}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {rows.slice(-4).map((r) => (
                            <motion.tr
                              key={String(r.id)}
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className={`transition-colors duration-700 ${fresh.has(String(r.id)) ? "bg-tint/15" : ""}`}
                            >
                              {COLS[k].map((c) => (
                                <td key={c} className="whitespace-nowrap px-2 py-1">
                                  {String(r[c] ?? "")}
                                </td>
                              ))}
                            </motion.tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Widget>
  );
}
