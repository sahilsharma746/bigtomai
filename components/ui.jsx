"use client";

// Small shared UI pieces used across the site.

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { brand, grades } from "@/lib/data";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span
        className="grid h-7 w-7 place-items-center rounded-[9px] bg-yellow shadow-[0_4px_12px_rgba(13,148,136,0.35)]"
        aria-hidden
      >
        <svg width="16" height="16" viewBox="0 0 32 32">
          <rect x="3" y="5" width="26" height="4.5" rx="2.25" fill="#fff" />
          <rect x="8" y="9.5" width="2.6" height="17" rx="1.2" fill="#fff" />
          <rect x="21.4" y="9.5" width="2.6" height="17" rx="1.2" fill="#fff" />
          <rect x="13" y="14" width="6" height="12.5" rx="2" fill="#fff" />
        </svg>
      </span>
      <span className="text-[21px] font-bold leading-none tracking-[-0.03em] text-ink">
        {brand.name.toLowerCase()}
        <span className="text-yellow">.</span>
      </span>
    </Link>
  );
}

// Sticky pill-shaped header. Pass the right-hand nav as children.
export function NavBar({ children }) {
  return (
    <header className="relative z-30 px-3 pt-3 sm:sticky sm:top-0 sm:px-6">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-x-5 gap-y-2 rounded-[26px] border border-edge bg-sheet/85 px-4 py-2.5 shadow-[0_10px_34px_rgba(var(--shadow),0.09)] backdrop-blur-md sm:rounded-full sm:pl-6 sm:pr-2">
        <Logo />
        {children}
      </div>
    </header>
  );
}

// kind: "primary" (teal) | "dark" | "ghost"
export function Btn({ children, kind = "primary", className = "", ...props }) {
  const look =
    kind === "primary"
      ? "bg-yellow text-white shadow-[0_8px_22px_rgba(13,148,136,0.30)] hover:shadow-[0_12px_28px_rgba(13,148,136,0.40)]"
      : kind === "dark"
        ? "bg-panel text-[var(--panel-text)] hover:brightness-110"
        : "border-[1.5px] border-rule-2 bg-field text-ink hover:border-ink";
  return (
    <button
      {...props}
      className={`lift rounded-full px-5 py-2.5 text-[15px] font-semibold disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none ${look} ${className}`}
    >
      {children}
    </button>
  );
}

// Animates a number from its previous value up to `to`.
export function CountUp({ to, ms = 900, format = (n) => n.toLocaleString("en-US") }) {
  const [value, setValue] = useState(0);
  const from = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const start = performance.now();
    const startValue = from.current;
    let frame = 0;
    const tick = (now) => {
      const progress = reduced ? 1 : Math.min(1, (now - start) / ms);
      setValue(startValue + (to - startValue) * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
      else from.current = to;
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [to, ms]);

  return <>{format(Math.round(value))}</>;
}

// Fuel grade chip, e.g. <Grade id="diesel" />
export function Grade({ id, off, size = 12 }) {
  const grade = grades.find((g) => g.id === id);
  const color = id === "diesel" ? "var(--g-diesel)" : id === "e85" ? "var(--g-e85)" : "var(--g-gas)";
  return (
    <span className="grade" data-off={off ? "true" : "false"} title={grade.label} style={{ fontSize: size, "--g": color }}>
      {grade.short}
    </span>
  );
}

export function Label({ children, hint, htmlFor, required }) {
  return (
    <label htmlFor={htmlFor} className="block">
      <span className="text-[13.5px] font-semibold">
        {children}
        {required && <span className="text-yellow"> *</span>}
      </span>
      {hint && <span className="mt-0.5 block text-[12.5px] text-faded">{hint}</span>}
    </label>
  );
}

// White card with an optional eyebrow, title, subtitle and right-hand slot.
export function Panel({ title, sub, children, right, eyebrow }) {
  return (
    <section className="rise rounded-[24px] border border-edge bg-sheet shadow-[0_18px_50px_rgba(var(--shadow),0.07)] sm:rounded-[28px]">
      <div className="flex flex-wrap items-start justify-between gap-3 px-4 pb-2 pt-5 sm:px-8 sm:pt-7">
        <div className="min-w-0">
          {eyebrow && (
            <p className="flex items-center gap-2">
              <span className="dot" />
              <span className="eyebrow text-ink-2">{eyebrow}</span>
            </p>
          )}
          <h2 className="mt-2 text-[25px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[30px]">{title}</h2>
          {sub && <p className="mt-2 max-w-[60ch] text-[14.5px] leading-relaxed text-ink-2">{sub}</p>}
        </div>
        {right}
      </div>
      <div className="px-4 pb-6 pt-4 sm:px-8 sm:pb-7">{children}</div>
    </section>
  );
}

const STATUS_TONES = {
  ok: ["var(--ok-wash)", "var(--ok)"],
  warn: ["var(--warn-wash)", "var(--warn)"],
  err: ["var(--err-wash)", "var(--err)"],
  neutral: ["var(--canopy-2)", "var(--ink-2)"],
};

export function Status({ tone, children }) {
  const [background, color] = STATUS_TONES[tone];
  return (
    <span
      className="inline-block shrink-0 self-start whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12px] font-semibold"
      style={{ background, color }}
    >
      {children}
    </span>
  );
}

// Theme is stored on <html data-theme> and in localStorage (see the inline script in app/layout.jsx).
const THEME_EVENT = "bigtom-theme";
const readTheme = () =>
  typeof document === "undefined" ? "light" : document.documentElement.dataset.theme === "dark" ? "dark" : "light";

export function ThemeToggle() {
  const dark =
    useSyncExternalStore(
      (fn) => {
        window.addEventListener(THEME_EVENT, fn);
        return () => window.removeEventListener(THEME_EVENT, fn);
      },
      readTheme,
      () => "light",
    ) === "dark";

  function toggle() {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("bigtom-theme", next);
    } catch {}
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className="lift grid h-9 w-9 shrink-0 place-items-center rounded-full border border-rule bg-field text-ink"
    >
      {dark ? (
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
          <circle cx="10" cy="10" r="3.6" />
          <path d="M10 1.8v2M10 16.2v2M1.8 10h2M16.2 10h2M4.2 4.2l1.4 1.4M14.4 14.4l1.4 1.4M4.2 15.8l1.4-1.4M14.4 5.6l1.4-1.4" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden>
          <path d="M16.5 12.4A7 7 0 0 1 7.6 3.5a7 7 0 1 0 8.9 8.9Z" />
        </svg>
      )}
    </button>
  );
}
