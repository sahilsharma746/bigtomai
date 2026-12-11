"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./TomAvatar.module.css";

const TYPE_MS = 32; // muted typing speed

// Assistant portrait with a speech bubble. The lines type out on load (muted);
// "Hear me" plays the recorded `audio` (all lines in one file) and types in step with it.
// Browsers block sound until the visitor clicks, so it never auto-plays audio.
// `children` go under the bubble, in the same column (left-aligned with "Hear me" on desktop).
export default function TomAvatar({ lines, photo = "/avatar/tom.jpg", audio, children }) {
  const [shown, setShown] = useState(() => lines.map(() => 0));
  const [mode, setMode] = useState("typing"); // "typing" | "speaking" | "idle"
  const runId = useRef(0);
  const player = useRef(null);

  useEffect(
    () => () => {
      runId.current++;
      player.current?.pause();
    },
    [],
  );

  // Muted typing on first load.
  useEffect(() => {
    if (mode !== "typing") return;
    const id = runId.current;
    let line = 0;
    let ch = 0;
    const timer = setInterval(() => {
      if (id !== runId.current) return clearInterval(timer);
      ch++;
      if (ch > lines[line].length) {
        line++;
        ch = 0;
        if (line >= lines.length) {
          clearInterval(timer);
          setMode("idle");
          return;
        }
      }
      setShown(lines.map((text, i) => (i < line ? text.length : i === line ? ch : 0)));
    }, TYPE_MS);
    return () => clearInterval(timer);
  }, [mode, lines]);

  // Reveal text in proportion to playback, spread over the lines by length.
  const speak = useCallback(() => {
    const id = ++runId.current;
    const el = (player.current ??= new Audio(audio));
    el.currentTime = 0;
    setShown(lines.map(() => 0));
    setMode("speaking");

    const total = lines.reduce((n, t) => n + t.length, 0);
    const onTime = () => {
      if (id !== runId.current || !el.duration) return;
      let left = Math.round((el.currentTime / el.duration) * total);
      setShown(
        lines.map((t) => {
          const n = Math.min(t.length, Math.max(0, left));
          left -= t.length;
          return n;
        }),
      );
    };
    const onEnd = () => {
      el.removeEventListener("timeupdate", onTime);
      if (id !== runId.current) return;
      setShown(lines.map((t) => t.length));
      setMode("idle");
    };
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("ended", onEnd, { once: true });
    el.play().catch(onEnd);
  }, [audio, lines]);

  const stop = useCallback(() => {
    runId.current++;
    player.current?.pause();
    setShown(lines.map((t) => t.length));
    setMode("idle");
  }, [lines]);

  const speaking = mode === "speaking";

  return (
    <div className="flex flex-col items-center gap-6 md:flex-row md:items-center md:gap-8">
      <div className="relative aspect-square w-[280px] shrink-0 sm:w-[340px] lg:w-[420px]">
        <div
          className={`absolute inset-0 rounded-full border-[3px] border-yellow ${speaking ? styles.ring : "opacity-0"}`}
          aria-hidden
        />
        {/* Circle uses the portrait's own background colour, and the photo sits a bit smaller
            at the bottom so there's room above the hair. */}
        <div
          className={`absolute inset-[6px] overflow-hidden rounded-full ring-1 ring-rule shadow-[0_14px_34px_rgba(79,70,229,0.25)] ${styles.bob}`}
          style={{ backgroundColor: "#ceefee" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo}
            alt="BigTom, your AI assistant"
            className="absolute bottom-0 left-1/2 w-[95%] max-w-none -translate-x-1/2"
          />
        </div>
        <div
          className={`absolute bottom-[8%] right-[2%] flex h-9 items-center gap-[3px] rounded-full border border-rule bg-sheet px-2.5 shadow-[0_6px_16px_rgba(var(--shadow),0.15)] transition-opacity ${speaking ? "opacity-100" : "opacity-0"}`}
          aria-hidden
        >
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`block w-[3px] rounded-full bg-yellow ${styles.bar}`} style={{ animationDelay: `${i * 0.12}s` }} />
          ))}
        </div>
      </div>

      <div className="w-full max-w-[720px] md:max-w-none md:flex-1">
        <div
          className="relative rounded-[26px] border border-rule bg-sheet px-7 py-8 text-left sm:px-10 sm:py-12 shadow-[0_10px_30px_rgba(var(--shadow),0.07)] md:rounded-bl-[8px]"
          aria-live="polite"
        >
          {lines.map((text, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? "text-[clamp(18px,1.9vw,22px)] font-semibold leading-[1.35] text-ink"
                  : "mt-3 text-[16px] leading-[1.5] text-ink-2 sm:text-[17px]"
              }
            >
              <span>{text.slice(0, shown[i])}</span>
              {/* Untyped text shows faintly, so the bubble looks complete and never changes size. */}
              <span className="opacity-25" aria-hidden>
                {text.slice(shown[i])}
              </span>
            </p>
          ))}
        </div>

        {audio && (
          <div className="mt-3 flex items-center gap-3 md:pl-2">
            <button
              type="button"
              onClick={speaking ? stop : speak}
              className="lift mono inline-flex items-center gap-2 rounded-full border border-rule-2 bg-field px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink"
            >
              {speaking ? (
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                  <rect x="2" y="2" width="8" height="8" rx="1.5" fill="currentColor" />
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                  <path d="M3 1.8v8.4L10 6 3 1.8Z" fill="currentColor" />
                </svg>
              )}
              {speaking ? "Stop" : "Hear me"}
            </button>
            <span className="text-[12.5px] text-faded">{speaking ? "Speaking…" : "Sound is off until you press play"}</span>
          </div>
        )}
        {children && <div className="md:pl-2">{children}</div>}
      </div>
    </div>
  );
}
