"use client";

import { useEffect, useRef, useState } from "react";
import { demoLines } from "./content";

// "Check a Demo" button and its popup listing the lines of business.
// Picking one opens that LOB's demo assistant, which signs the visitor in by itself.
export default function CheckDemo() {
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(null); // LOB picked whose demo link isn't set up yet
  const panel = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    panel.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => {
    setOpen(false);
    setPending(null);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="lift rounded-full bg-yellow px-7 py-4 text-[16px] font-semibold text-white shadow-[0_14px_34px_rgba(13,148,136,0.35)]"
      >
        Check a Demo
      </button>

      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/45 px-4 backdrop-blur-sm" onClick={close}>
          <div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="check-demo-title"
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="pop w-full max-w-[460px] rounded-[26px] border border-rule bg-sheet p-6 text-left shadow-[0_30px_80px_rgba(0,0,0,0.35)] outline-none"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow">Check a demo</p>
                <h2 id="check-demo-title" className="mt-1.5 text-[22px] font-bold leading-tight text-ink">
                  Pick your line of business
                </h2>
                <p className="mt-1.5 text-[14px] text-ink-2">We'll open a demo assistant with sample data, already signed in.</p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-rule bg-field text-ink"
              >
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden>
                  <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <ul className="mt-5 grid gap-2">
              {demoLines.map((lob) => (
                <li key={lob.id}>
                  {lob.url ? (
                    <a
                      href={lob.url}
                      className="lift flex items-center justify-between gap-3 rounded-[16px] border border-rule bg-field px-4 py-3.5 hover:border-yellow"
                    >
                      <LobText lob={lob} />
                      <Arrow />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setPending(lob.id)}
                      className="lift flex w-full items-center justify-between gap-3 rounded-[16px] border border-rule bg-field px-4 py-3.5 text-left hover:border-yellow"
                    >
                      <LobText lob={lob} />
                      {pending === lob.id ? (
                        <span className="mono shrink-0 text-[10.5px] font-bold uppercase tracking-[0.12em] text-faded">Coming soon</span>
                      ) : (
                        <Arrow />
                      )}
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}

function LobText({ lob }) {
  return (
    <span>
      <span className="block text-[15.5px] font-semibold text-ink">{lob.label}</span>
      <span className="mt-0.5 block text-[13px] text-ink-2">{lob.hint}</span>
    </span>
  );
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" className="shrink-0 text-yellow" aria-hidden>
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
