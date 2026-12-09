"use client";

import { useEffect, useState } from "react";
import { Btn } from "@/components/ui";
import { cardClass } from "./styles";
import { syncStages } from "./content";

// QuickBooks connection card. "Sync now" animates each stage's progress bar in turn.
export default function SyncDemo() {
  const [syncing, setSyncing] = useState(false);
  // Index of the stage currently running (syncStages.length = all done).
  const [currentStage, setCurrentStage] = useState(syncStages.length);
  // Progress of the current stage, 0 to 1.
  const [stageProgress, setStageProgress] = useState(1);

  useEffect(() => {
    if (!syncing) return;
    if (currentStage >= syncStages.length) {
      const finishTimer = setTimeout(() => setSyncing(false), 300);
      return () => clearTimeout(finishTimer);
    }
    const stepTimer = setTimeout(() => {
      if (stageProgress >= 1) {
        setCurrentStage((stage) => stage + 1);
        setStageProgress(0);
      } else {
        setStageProgress((progress) => Math.min(1, progress + 0.25));
      }
    }, 220);
    return () => clearTimeout(stepTimer);
  }, [syncing, currentStage, stageProgress]);

  const startSync = () => {
    setCurrentStage(0);
    setStageProgress(0);
    setSyncing(true);
  };

  return (
    <div className={`${cardClass} p-5 sm:p-6`}>
      <div className="flex flex-wrap items-center gap-3">
        <span
          className="grid h-10 w-10 place-items-center rounded-[12px] bg-panel text-[var(--panel-text)]"
          aria-hidden
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            <path d="M4 15V6M8 15V3M12 15v-6M16 15V8" />
            <path d="M2.5 17.5h15" />
          </svg>
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[16px] font-bold">QuickBooks Online</p>
          <p className="text-[12.5px] text-ink-2">Lone Star Fuel Stops LLC · authorized via OAuth</p>
        </div>
        <span
          className="rounded-full px-2.5 py-0.5 text-[12px] font-semibold text-ok"
          style={{ background: "var(--ok-wash)" }}
        >
          Connected
        </span>
      </div>

      <ul className="mt-5 grid gap-3">
        {syncStages.map((stage, index) => {
          const isDone = index < currentStage;
          const isRunning = index === currentStage && syncing;
          const progress = isDone ? 1 : isRunning ? stageProgress : 0;
          return (
            <li key={stage.name}>
              <div className="flex items-baseline justify-between gap-3 text-[13.5px]">
                <span className="font-semibold" style={{ color: isDone || isRunning ? "var(--ink)" : "var(--faded)" }}>
                  {stage.name}
                </span>
                <span className="mono shrink-0 text-[11.5px] text-ink-2">
                  {isDone || isRunning
                    ? `${Math.round(stage.rows * progress).toLocaleString("en-US")} rows · ${(stage.mb * progress).toFixed(1)} MB`
                    : "waiting"}
                </span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-canopy-2">
                <div
                  className="h-full rounded-full bg-yellow transition-all duration-200"
                  style={{ width: `${100 * progress}%` }}
                />
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-rule pt-4">
        <p className="mono text-[11.5px] text-ink-2">
          {syncing ? "Syncing…" : "Last sync: today 6:00 am · next: 12:00 am"}
        </p>
        <Btn
          kind="dark"
          disabled={syncing}
          onClick={startSync}
          className="mono !py-2 text-[12px] uppercase tracking-[0.14em]"
        >
          Sync now
        </Btn>
      </div>
    </div>
  );
}
