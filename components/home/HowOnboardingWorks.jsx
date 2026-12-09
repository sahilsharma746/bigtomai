import SectionHeading from "./SectionHeading";
import { cardClass, darkCardClass } from "./styles";
import { onboardingSteps } from "./content";

// "How onboarding works": four numbered steps. The last step is dark.
export default function HowOnboardingWorks() {
  return (
    <section id="how" className="mx-auto max-w-[1240px] px-4 pt-20 sm:px-6">
      <SectionHeading
        eyebrow="How onboarding works"
        title="From sign-up to first question."
        sub="Most operators are asking questions the same afternoon they connect."
      />
      <ol className="stagger mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {onboardingSteps.map(({ title, body }, index) => {
          const isDark = index === 3;
          return (
            <li
              className={`lift ${cardClass} p-6 hover:shadow-[0_18px_40px_rgba(var(--shadow),0.09)] ${isDark ? darkCardClass : ""}`}
              key={title}
            >
              <span className="mono text-[12px]" style={{ color: isDark ? "var(--yellow)" : "var(--faded)" }}>
                0{index + 1}
              </span>
              <p className="mt-6 text-[19px] font-bold tracking-[-0.02em]">{title}</p>
              <p
                className="mt-2 text-[14.5px] leading-relaxed"
                style={{ color: isDark ? "rgba(246,244,240,.65)" : "var(--ink-2)" }}
              >
                {body}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
