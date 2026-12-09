import Link from "next/link";
import HeroChatDemo from "./HeroChatDemo";
import { heroBadges, worksWith } from "./content";

function CheckIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12">
      <path
        d="M2.5 6.2 5 8.6 9.6 3.6"
        fill="none"
        stroke="#fff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Hero: headline, CTAs, chat demo with floating badges, "Works with" strip.
export default function Hero() {
  return (
    <section className="relative px-4 pt-12 sm:px-6 sm:pt-20">
      <div className="stagger mx-auto max-w-[980px] text-center">
        <h1 className="mx-auto text-[clamp(34px,5.2vw,64px)] font-bold leading-[1.05] tracking-[-0.03em] sm:whitespace-nowrap">
          {"Ask your stations "}
          <span className="teal-text">anything.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[58ch] text-[17px] leading-[1.6] text-ink-2 sm:text-[19px]">
          Connect QuickBooks and ask about cash, customers, suppliers and margin in plain English. Every number comes
          from a real query on your own books. Then export it, email it, or call the customer from the answer.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/onboarding"
            className="lift rounded-full bg-yellow px-7 py-4 text-[16px] font-semibold text-white shadow-[0_14px_34px_rgba(13,148,136,0.35)]"
          >
            Start onboarding
          </Link>
          <a
            href="#demo"
            className="lift rounded-full border-[1.5px] border-rule-2 bg-field px-7 py-4 text-[16px] font-semibold"
          >
            Book a demo
          </a>
        </div>
        <p className="eyebrow mt-6">About 15 minutes with QuickBooks to hand</p>
      </div>

      <div className="relative mx-auto mt-14 max-w-[1140px] sm:mt-16">
        {/* Soft glow behind the demo */}
        <div
          className="pointer-events-none absolute inset-x-0 -top-12 bottom-0 rounded-[60px] blur-3xl sm:-inset-x-6"
          style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
          aria-hidden
        />
        {heroBadges.map(({ label, position, delay }) => (
          <span
            className={`float absolute z-10 hidden items-center gap-2 rounded-full border border-rule bg-sheet px-3.5 py-2 text-[12.5px] font-semibold shadow-[0_14px_34px_rgba(var(--shadow),0.14)] xl:flex ${position}`}
            style={{ animationDelay: delay }}
            key={label}
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-yellow text-white" aria-hidden>
              <CheckIcon />
            </span>
            {label}
          </span>
        ))}
        <div className="relative">
          <HeroChatDemo />
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-[900px] flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[14px] font-semibold text-ink-2">
        <span className="eyebrow">Works with</span>
        {worksWith.map((name) => (
          <span key={name}>{name}</span>
        ))}
      </div>
    </section>
  );
}
