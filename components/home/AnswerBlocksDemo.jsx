"use client";

import { useEffect, useState } from "react";
import { CountUp } from "@/components/ui";
import CallPopup from "./CallPopup";
import EmailPopup from "./EmailPopup";
import { cardClass } from "./styles";
import {
  agingBarColors,
  answerBlockFollowUps,
  answerBlockParts,
  arCustomers,
  exportFormats,
  formatDollars,
  openArTotal,
  overSixtyDaysTotal,
  sumAgingColumn,
} from "./content";

// Shows an em dash for empty aging cells.
const amountOrDash = (amount) => (amount ? formatDollars(amount) : "—");

// The "What’s our AR aging by customer?" answer, with working Call / Email / Export demo buttons.
export default function AnswerBlocksDemo() {
  const [call, setCall] = useState(null);
  const [email, setEmail] = useState(null);
  const [exportedFormat, setExportedFormat] = useState("");

  // Call demo: "ringing" for 1.8s, then "live" with a ticking seconds counter.
  useEffect(() => {
    if (!call) return;
    const timer = setTimeout(
      () =>
        setCall((current) => {
          if (!current) return current;
          if (current.stage === "ringing") return { ...current, stage: "live" };
          return { ...current, secs: current.secs + 1 };
        }),
      call.stage === "ringing" ? 1800 : 1000,
    );
    return () => clearTimeout(timer);
  }, [call]);

  const agingBuckets = [
    ["Current", sumAgingColumn("cur")],
    ["31–60", sumAgingColumn("d30")],
    ["61–90", sumAgingColumn("d60")],
    ["90+", sumAgingColumn("d90")],
  ];
  const largestBucket = Math.max(...agingBuckets.map((bucket) => bucket[1]));

  const startCall = (customer) =>
    setCall({
      name: customer.name,
      phone: customer.phone,
      stage: "ringing",
      secs: 0,
      muted: false,
      pad: false,
      keys: "",
    });

  const startEmail = (customer) =>
    setEmail({
      name: customer.name,
      email: customer.email,
      sent: false,
    });

  return (
    <div className="relative">
      <div className={`${cardClass} overflow-hidden`}>
        <div className="flex flex-wrap items-center gap-3 border-b border-rule px-5 py-4 sm:px-7">
          <span className="eyebrow">Answer blocks</span>
          <span className="ml-auto rounded-[16px] rounded-br-[6px] bg-yellow px-4 py-2 text-[14.5px] font-medium text-white">
            What’s our AR aging by customer?
          </span>
        </div>

        <div className="grid gap-5 px-5 py-6 sm:px-7 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          {/* Left: text, KPI cards, table */}
          <div className="min-w-0">
            <p className="text-[15.5px] leading-relaxed">
              {"You have "}
              <b>{formatDollars(openArTotal)}</b>
              {" open across four fleet accounts. "}
              <b>{formatDollars(overSixtyDaysTotal)}</b>
              {" ("}
              {Math.round((overSixtyDaysTotal / openArTotal) * 100)}%) is more than 60 days old, most of it Gulf Coast
              Paving’s 90+ balance.
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <div className="rounded-[18px] border border-rule bg-field p-4">
                <p className="text-[12.5px] font-semibold text-ink-2">Open AR</p>
                <p className="mono mt-2 text-[22px] font-bold sm:text-[24px]">
                  <CountUp to={openArTotal} format={formatDollars} />
                </p>
              </div>
              <div className="rounded-[18px] bg-panel p-4 text-[var(--panel-text)]">
                <p className="flex items-center justify-between text-[12.5px] font-semibold text-white/70">
                  {"Over 60 days "}
                  <span className="dot" />
                </p>
                <p className="mono mt-2 text-[22px] font-bold sm:text-[24px]">
                  <CountUp to={overSixtyDaysTotal} format={formatDollars} />
                </p>
              </div>
            </div>

            <div className="scroller mt-4 rounded-[18px] border border-rule bg-field">
              <table className="w-full min-w-[560px] text-left text-[13.5px]">
                <thead>
                  <tr className="border-b border-rule text-[11.5px] text-ink-2">
                    <th className="px-4 py-2.5 font-semibold">Customer</th>
                    <th className="px-3 py-2.5 text-right font-semibold">Current</th>
                    <th className="px-3 py-2.5 text-right font-semibold">31–60</th>
                    <th className="px-3 py-2.5 text-right font-semibold">61–90</th>
                    <th className="px-3 py-2.5 text-right font-semibold">90+</th>
                    <th className="px-3 py-2.5 font-semibold">
                      <span className="sr-only">Contact</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="mono divide-y divide-rule">
                  {arCustomers.map((customer) => (
                    <tr key={customer.name}>
                      <td className="ui px-4 py-2.5 font-semibold">{customer.name}</td>
                      <td className="px-3 py-2.5 text-right">{amountOrDash(customer.cur)}</td>
                      <td className="px-3 py-2.5 text-right">{amountOrDash(customer.d30)}</td>
                      <td
                        className="px-3 py-2.5 text-right"
                        style={{ color: customer.d60 ? "var(--warn)" : undefined }}
                      >
                        {amountOrDash(customer.d60)}
                      </td>
                      <td
                        className="px-3 py-2.5 text-right"
                        style={{ color: customer.d90 ? "var(--err)" : undefined }}
                      >
                        {amountOrDash(customer.d90)}
                      </td>
                      <td className="ui px-3 py-2">
                        <span className="flex justify-end gap-1">
                          <button
                            type="button"
                            onClick={() => startCall(customer)}
                            className="lift rounded-full border border-rule px-2.5 py-1 text-[12px] font-semibold"
                          >
                            Call
                          </button>
                          <button
                            type="button"
                            onClick={() => startEmail(customer)}
                            className="lift rounded-full border border-rule px-2.5 py-1 text-[12px] font-semibold"
                          >
                            Email
                          </button>
                        </span>
                      </td>
                    </tr>
                  ))}
                  <tr className="font-bold">
                    <td className="ui px-4 py-2.5">Total</td>
                    {agingBuckets.map(([label, total]) => (
                      <td className="px-3 py-2.5 text-right" key={label}>
                        {formatDollars(total)}
                      </td>
                    ))}
                    <td />
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Right: chart, assumptions, follow-ups, exports */}
          <div className="min-w-0">
            <div className="rounded-[18px] border border-rule bg-field p-4">
              <p className="text-[12.5px] font-semibold text-ink-2">By age</p>
              <div className="mt-3 flex h-[150px] items-end gap-3">
                {agingBuckets.map(([label, total], index) => (
                  <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5" key={label}>
                    <span className="mono text-[10.5px] text-ink-2">{Math.round(total / 1000)}k</span>
                    <div
                      className="w-full rounded-t-[8px]"
                      style={{
                        height: `${(total / largestBucket) * 110}px`,
                        background: agingBarColors[index],
                      }}
                    />
                    <span className="mono text-[10.5px] text-ink-2">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 rounded-[18px] bg-canopy p-4 text-[13px] leading-relaxed text-ink-2">
              <p className="font-semibold text-ink">Assumptions</p>
              <p className="mt-1">Aged by invoice due date. Unapplied payments ($0) are not netted off.</p>
              <p className="mono mt-3 text-[11px]">Data as of today 6:00 am · QuickBooks sync #418</p>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {answerBlockFollowUps.map((followUp) => (
                <span
                  className="rounded-full border border-rule bg-field px-3 py-1.5 text-[12.5px] text-ink-2"
                  key={followUp}
                >
                  {followUp}
                </span>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {exportFormats.map((format) => (
                <button
                  type="button"
                  onClick={() => setExportedFormat(format)}
                  className="lift rounded-full border border-rule bg-field px-4 py-2 text-[13px] font-semibold"
                  key={format}
                >
                  {"Export "}
                  {format}
                </button>
              ))}
            </div>
            {exportedFormat && (
              <p className="pop mt-2 text-[12.5px] text-ok">
                ar-aging-today.{exportedFormat.toLowerCase()}
                {" is ready. The download link expires in 7 days. (Demo)"}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Numbered list of the block types shown above */}
      <div className="mt-4 flex flex-wrap gap-2">
        {answerBlockParts.map((part, index) => (
          <span
            className="flex items-center gap-1.5 rounded-full border border-rule bg-sheet px-3 py-1.5 text-[12.5px] font-semibold"
            key={part}
          >
            <span className="mono text-[11px] text-yellow">{String(index + 1).padStart(2, "0")}</span>
            {part}
          </span>
        ))}
      </div>

      {call && <CallPopup call={call} setCall={setCall} />}
      {email && <EmailPopup email={email} setEmail={setEmail} />}
    </div>
  );
}
