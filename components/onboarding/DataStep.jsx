"use client";

import { Panel } from "@/components/ui";
import { updateConnection } from "@/lib/api";
import { otherTools } from "@/lib/data";
import GoogleSheetsCard from "./GoogleSheetsCard";
import QuickBooksCard from "./QuickBooksCard";
import SourceIcon from "./SourceIcon";
import StepFooter from "./StepFooter";
import { SYNC_FREQUENCY_OPTIONS } from "./constants";
import { hasConnectedData, toSyncFrequency } from "./helpers";

// Step 2 · Connect data: Google Sheets + QuickBooks cards, "other tools" chips, sync schedule.
export default function DataStep({ data, set, next }) {
  const sources = data.sources;

  function toggleOtherTool(tool, selected) {
    set((draft) => ({
      ...draft,
      sources: {
        ...draft.sources,
        others: selected ? draft.sources.others.filter((t) => t !== tool) : [...draft.sources.others, tool],
      },
    }));
  }

  // Saves the choice to the draft and pushes it to any existing connections (errors ignored).
  function chooseSyncFrequency(sync) {
    set((draft) => ({ ...draft, sync }));
    const frequency = toSyncFrequency(sync);
    for (const connectionId of [sources.quickbooks.connectionId, sources.sheets.connectionId]) {
      if (connectionId) updateConnection(connectionId, { sync_frequency: frequency }).catch(() => {});
    }
  }

  return (
    <Panel
      eyebrow="Step 2 · Connect data"
      title="Connect your data"
      sub="Start with Google Sheets and QuickBooks. Nothing is changed in your sheets or books."
    >
      <div className="stagger grid gap-3">
        <GoogleSheetsCard data={data} set={set} icon={<SourceIcon kind="sheets" />} />
        <QuickBooksCard data={data} set={set} icon={<SourceIcon kind="qb" />} />
      </div>

      <div className="mt-5">
        <p className="text-[13.5px] font-semibold">
          {"Use anything else? "}
          <span className="font-normal text-faded">We’ll connect it with you during onboarding.</span>
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {otherTools.map((tool) => {
            const selected = sources.others.includes(tool);
            return (
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => toggleOtherTool(tool, selected)}
                className="lift rounded-full border-[1.5px] px-3 py-1 text-[13px] font-semibold"
                style={{
                  borderColor: selected ? "var(--ink)" : "var(--rule-2)",
                  background: selected ? "var(--panel)" : "var(--field)",
                  color: selected ? "var(--panel-text)" : "var(--ink-2)",
                }}
                key={tool}
              >
                {tool}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 border-t border-rule pt-5">
        <p className="text-[15px] font-bold">How fresh should your data be?</p>
        <p className="mt-0.5 text-[13px] text-ink-2">
          BigTom syncs QuickBooks and your sheets on this schedule. You can press Sync now any time.
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          {SYNC_FREQUENCY_OPTIONS.map(([value, title, description]) => (
            <button
              type="button"
              onClick={() => chooseSyncFrequency(value)}
              className="lift rounded-[18px] border-[1.5px] px-4 py-3.5 text-left"
              style={{
                borderColor: data.sync === value ? "var(--ink)" : "var(--rule-2)",
                background: data.sync === value ? "var(--yellow-wash)" : "var(--field)",
              }}
              key={value}
            >
              <span className="block text-[15.5px] font-bold">{title}</span>
              <span className="mt-1 block text-[13px] leading-snug text-ink-2">{description}</span>
            </button>
          ))}
        </div>
      </div>

      <StepFooter
        disabled={!hasConnectedData(data)}
        note={
          hasConnectedData(data)
            ? "You can connect more any time after onboarding."
            : "Connect Google Sheets or QuickBooks to continue."
        }
        onNext={next}
      />
    </Panel>
  );
}
