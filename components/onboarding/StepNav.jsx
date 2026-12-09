"use client";

import { ONBOARDING_STEPS } from "./constants";
import { isStepComplete } from "./helpers";

// Left-hand stepper (horizontal scroller on mobile, sticky column on desktop).
export default function StepNav({ data, currentStep, signedIn, onSelect }) {
  return (
    <nav aria-label="Onboarding steps" className="min-w-0">
      <ol className="scroller stagger flex gap-1.5 lg:sticky lg:top-24 lg:flex-col lg:gap-1">
        {ONBOARDING_STEPS.map((step, index) => {
          const done = isStepComplete(step.id, data, signedIn);
          const active = index === currentStep;
          return (
            <li className="shrink-0" key={step.id}>
              <button
                type="button"
                onClick={() => onSelect(index)}
                aria-current={active ? "step" : undefined}
                className="lift flex w-full items-center gap-3 rounded-full px-3 py-2.5 text-left"
                style={{
                  background: active ? "var(--panel)" : "transparent",
                  boxShadow: active ? "0 10px 24px rgba(var(--shadow),.18)" : undefined,
                }}
              >
                <span
                  className="cond relative grid h-7 w-7 shrink-0 place-items-center overflow-hidden rounded-full text-[14px] font-bold"
                  style={{
                    background: done ? "var(--ok)" : active ? "var(--yellow)" : "var(--field)",
                    color: done || active ? "var(--panel-text)" : "var(--ink-2)",
                  }}
                >
                  {done ? (
                    <svg width="13" height="13" viewBox="0 0 12 12" aria-hidden>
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
                    index + 1
                  )}
                </span>
                <span
                  className="whitespace-nowrap text-[14.5px] font-semibold"
                  style={{ color: active ? "var(--panel-text)" : "var(--ink-2)" }}
                >
                  {step.label}
                  {"optional" in step && (
                    <span
                      className="ml-1 text-[12px] font-normal"
                      style={{ color: active ? "rgba(255,255,255,.55)" : "var(--faded)" }}
                    >
                      optional
                    </span>
                  )}
                </span>
                {active && <span className="dot ml-auto hidden lg:block" />}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
