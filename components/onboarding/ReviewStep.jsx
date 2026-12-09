"use client";

import { Btn } from "@/components/ui";
import { businessTypes } from "@/lib/data";
import SetupComplete from "./SetupComplete";
import { isStepComplete } from "./helpers";

// Step 5 · Review: checklist of the earlier steps and the Finish button.
// After finishing, shows the "You’re set up" screen instead.
export default function ReviewStep({ data, set, go, signedIn }) {
  const checks = [
    {
      label: "Company details",
      ok: isStepComplete("company", data, signedIn),
      step: 0,
      detail: data.company.legalName || "Not filled in",
    },
    {
      label: "Data connected",
      ok: isStepComplete("data", data, signedIn),
      step: 1,
      detail:
        [data.sources.quickbooks.connected && "QuickBooks", data.sources.sheets.connected && "Google Sheets"]
          .filter(Boolean)
          .join(" · ") || "Nothing connected yet",
    },
    {
      label: "Data freshness",
      ok: true,
      step: 1,
      detail: data.sync === "twice" ? "Syncs twice a day" : "Syncs once a day",
    },
    {
      label: "Assistant",
      ok: isStepComplete("assistant", data, signedIn),
      step: 2,
      detail:
        [data.assistant.email && "emails with your OK", data.assistant.calls && "calls"]
          .filter(Boolean)
          .join(" · ") || "Answers only",
    },
  ];
  const allDone = checks.every((check) => check.ok);

  if (data.submitted) return <SetupComplete data={data} />;

  return (
    <section className="rise rounded-[28px] border border-edge bg-sheet shadow-[0_18px_50px_rgba(var(--shadow),0.07)]">
      <div className="border-b border-rule px-4 pb-5 pt-5 sm:px-8 sm:pt-6">
        <p className="flex items-center gap-2">
          <span className="dot" />
          <span className="eyebrow text-ink-2">Step 5 · Review</span>
        </p>
        <h2 className="mt-2 text-[25px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[30px]">
          Review and finish
        </h2>
        <p className="mt-1 text-[13.5px] text-ink-2">Check everything once. You can change any of it later.</p>
      </div>
      <ul className="stagger divide-y divide-rule">
        {checks.map((check) => (
          <li className="flex items-center gap-x-3 px-4 py-4 sm:gap-x-4 sm:px-8" key={check.label}>
            <span
              className="grid h-6 w-6 shrink-0 place-items-center rounded-full"
              style={{ background: check.ok ? "var(--ok)" : "var(--err-wash)" }}
            >
              {check.ok ? (
                <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden>
                  <path
                    d="M2.5 6.2 5 8.6 9.6 3.6"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                <span className="text-[13px] font-bold text-err">!</span>
              )}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-semibold">{check.label}</span>
              <span className="block text-[13px] text-ink-2">{check.detail}</span>
            </span>
            <button
              type="button"
              onClick={() => go(check.step)}
              className="text-[13.5px] font-semibold underline underline-offset-2"
            >
              {check.ok ? "Edit" : "Finish this"}
            </button>
          </li>
        ))}
      </ul>
      <div className="border-t border-rule px-4 py-5 sm:px-8">
        <p className="text-[13.5px] font-bold">Business</p>
        <p className="mt-1 text-[14px] text-ink-2">
          {businessTypes.find((type) => type.id === data.company.businessType)?.label ?? "—"}
          {" · HQ "}
          {data.company.hqState || "—"}
        </p>
      </div>
      <div className="flex flex-col-reverse items-stretch gap-3 border-t border-rule px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-[13.5px] text-ink-2">
          {allDone ? "Everything required is in place." : "Finish the steps marked above to submit."}
        </p>
        <Btn type="button" disabled={!allDone} onClick={() => set((draft) => ({ ...draft, submitted: true }))}>
          Finish setup
        </Btn>
      </div>
    </section>
  );
}
