"use client";

import { useEffect, useState } from "react";
import { chatExamples, earlierChats, formatDollars, glanceCards } from "./content";

// Timing of each example: typing dots, then the answer, then move to the next example.
const SHOW_TYPING_AT = 700;
const SHOW_ANSWER_AT = 2000;
const NEXT_EXAMPLE_AT = 9000;

// Phase of the current example: 0 = question only, 1 = typing dots, 2 = answer shown.
const PHASE_TYPING = 1;
const PHASE_ANSWER = 2;

// Compact money label for the answer bars: $1.47M, $214k, or $27,470.
function formatBarValue(value) {
  if (value >= 1000000) return "$" + (value / 1000000).toFixed(2) + "M";
  if (value >= 100000) return "$" + Math.round(value / 1000) + "k";
  return formatDollars(value);
}

// Bar colour by position (first, second, rest).
function barColor(index) {
  if (index === 0) return "var(--yellow)";
  if (index === 1) return "#d99a00";
  return "#6b84a3";
}

// The auto-cycling app.bigtom.ai chat mock in the hero.
export default function HeroChatDemo() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const typingTimer = setTimeout(() => setPhase(PHASE_TYPING), SHOW_TYPING_AT);
    const answerTimer = setTimeout(() => setPhase(PHASE_ANSWER), SHOW_ANSWER_AT);
    const nextTimer = setTimeout(() => {
      setPhase(0);
      setActiveIndex((index) => (index + 1) % chatExamples.length);
    }, NEXT_EXAMPLE_AT);
    return () => {
      clearTimeout(typingTimer);
      clearTimeout(answerTimer);
      clearTimeout(nextTimer);
    };
  }, [activeIndex]);

  const example = chatExamples[activeIndex];
  const largestBar = Math.max(...example.bars.map((bar) => bar[1]));

  const showExample = (index) => {
    setPhase(0);
    setActiveIndex(index);
  };
  const showNextExample = () => showExample((activeIndex + 1) % chatExamples.length);

  return (
    <div className="overflow-hidden rounded-[22px] border border-white/10 bg-panel text-[var(--panel-text)] shadow-[0_50px_120px_rgba(var(--shadow),0.35)] sm:rounded-[28px]">
      {/* Window title bar */}
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
        <span className="flex gap-1.5" aria-hidden>
          <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <i className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </span>
        <span className="mono mx-auto max-w-[60%] truncate rounded-full bg-white/[0.06] px-4 py-1 text-[11px] text-white/55">
          app.bigtom.ai / chat
        </span>
        <span className="hidden text-[12px] text-white/55 sm:block">Lone Star Stops</span>
      </div>

      <div className="grid lg:grid-cols-[220px_minmax(0,1fr)_250px]">
        {/* Left sidebar: question history */}
        <aside className="hidden border-r border-white/10 p-4 lg:block">
          <button
            type="button"
            onClick={showNextExample}
            className="w-full rounded-full bg-yellow px-3 py-2 text-[13px] font-semibold text-white"
          >
            New question
          </button>
          <p className="mono mt-5 text-[10px] uppercase tracking-[0.14em] text-white/40">Today</p>
          <ul className="mt-2 space-y-1">
            {chatExamples.map((item, index) => (
              <li key={item.question}>
                <button
                  type="button"
                  onClick={() => showExample(index)}
                  className="w-full truncate rounded-[10px] px-2.5 py-2 text-left text-[12.5px] transition"
                  style={{
                    background: index === activeIndex ? "rgba(255,255,255,.09)" : "transparent",
                    color: index === activeIndex ? "#fff" : "rgba(238,246,244,.6)",
                  }}
                >
                  {item.question}
                </button>
              </li>
            ))}
          </ul>
          <p className="mono mt-5 text-[10px] uppercase tracking-[0.14em] text-white/40">Earlier</p>
          <ul className="mt-2 space-y-1 text-[12.5px] text-white/45">
            {earlierChats.map((title) => (
              <li className="truncate px-2.5 py-1.5" key={title}>
                {title}
              </li>
            ))}
          </ul>
        </aside>

        {/* Conversation */}
        <div className="min-w-0 p-4 sm:p-6">
          <div className="min-h-[330px]">
            <div
              className="pop ml-auto max-w-[85%] rounded-[18px] rounded-br-[6px] bg-yellow px-4 py-2.5 text-[15px] font-medium text-white"
              key={`q${activeIndex}`}
            >
              {example.question}
            </div>

            {phase === PHASE_TYPING && (
              <div className="pop mt-3 inline-block rounded-[18px] rounded-bl-[6px] bg-white/10 px-4 py-3 text-white/70">
                <span className="typing">
                  <span />
                  <span />
                  <span />
                </span>
              </div>
            )}

            {phase === PHASE_ANSWER && (
              <div
                className="rise mt-3 max-w-[96%] rounded-[18px] rounded-bl-[6px] bg-white/[0.07] px-4 py-3.5 text-[15px] leading-relaxed"
                key={`a${activeIndex}`}
              >
                {example.answer}
                <div className="mt-3.5 grid grid-cols-3 gap-1.5 text-[12px] sm:gap-2">
                  {example.bars.map(([label, value], index) => (
                    <div className="min-w-0 rounded-[12px] bg-white/[0.06] px-2 py-2 sm:px-2.5" key={label}>
                      <p className="truncate text-[11px] text-white/55">{label}</p>
                      <p className="mono mt-0.5 text-[11.5px] font-bold sm:text-[12.5px]">{formatBarValue(value)}</p>
                      <div className="mt-1.5 h-1 rounded-full bg-white/10">
                        <div
                          className="grow h-1 rounded-full"
                          style={{
                            width: `${(value / largestBar) * 100}%`,
                            background: barColor(index),
                            animationDelay: `${0.15 + 0.12 * index}s`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mono mt-3 text-[10.5px] text-white/45">
                  {"Data as of today 6:00 am · "}
                  {example.source}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {example.followUps.map((followUp) => (
                    <button
                      type="button"
                      onClick={showNextExample}
                      className="rounded-full border border-white/15 px-2.5 py-1 text-[12px] text-white/80 transition hover:bg-white/10"
                      key={followUp}
                    >
                      {followUp}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Input bar with example dots */}
          <div className="mt-3 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-4 pr-1.5">
            <span className="min-w-0 flex-1 truncate text-[13px] text-white/40">
              Ask about cash, customers, suppliers…
            </span>
            <span className="flex gap-1.5">
              {chatExamples.map((item, index) => (
                <button
                  type="button"
                  aria-label={`Show example ${index + 1}`}
                  onClick={() => showExample(index)}
                  className="h-2 rounded-full transition-all"
                  style={{
                    width: index === activeIndex ? 20 : 8,
                    background: index === activeIndex ? "var(--yellow)" : "rgba(255,255,255,.25)",
                  }}
                  key={index}
                />
              ))}
            </span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-yellow text-white" aria-hidden>
              <svg
                width="14"
                height="14"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10 16V4M5 9l5-5 5 5" />
              </svg>
            </span>
          </div>
        </div>

        {/* Right sidebar: at a glance */}
        <aside className="hidden border-l border-white/10 p-4 lg:block">
          <p className="mono text-[10px] uppercase tracking-[0.14em] text-white/40">At a glance</p>
          <div className="mt-3 space-y-2.5">
            {glanceCards.map(({ label, value, note }, index) => (
              <div className="rounded-[14px] bg-white/[0.05] p-3" key={label}>
                <p className="text-[11.5px] text-white/55">{label}</p>
                <p className="mono mt-1 text-[17px] font-bold" style={{ color: index === 0 ? "var(--yellow)" : undefined }}>
                  {value}
                </p>
                <p className="mt-0.5 text-[11px] text-white/45">{note}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 flex items-center gap-2 text-[11.5px] text-white/55">
            <span className="dot ring" />
            QuickBooks synced 6:00 am
          </p>
        </aside>
      </div>
    </div>
  );
}
