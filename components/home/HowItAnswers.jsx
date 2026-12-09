import SectionHeading from "./SectionHeading";
import { answerPipelineSteps } from "./content";

// "How a question is answered": dark panel with the four pipeline steps.
export default function HowItAnswers() {
  return (
    <section className="px-3 pt-24 sm:px-6">
      <div className="mx-auto max-w-[1240px] rounded-[28px] bg-panel px-5 py-10 text-[var(--panel-text)] sm:rounded-[36px] sm:px-12 sm:py-14">
        <SectionHeading
          onDark
          eyebrow="How a question is answered"
          title={
            <>
              {"The model plans. "}
              <span className="text-yellow">Your data answers.</span>
            </>
          }
          sub="BigTom never asks a language model for a number. It asks it for a plan, checks the plan, and runs it on your data alone."
        />
        <ol className="stagger mt-10 grid gap-3 md:grid-cols-4">
          {answerPipelineSteps.map(({ title, body }, index) => (
            <li className="relative rounded-[22px] border border-white/10 bg-white/5 p-5" key={title}>
              <span className="mono text-[12px] text-yellow">0{index + 1}</span>
              <p className="mt-4 text-[18px] font-bold">{title}</p>
              <p className="mt-2 text-[13.5px] leading-relaxed text-white/65">{body}</p>
              {/* Arrow to the next step (not after the last) */}
              {index < answerPipelineSteps.length - 1 && (
                <span
                  className="absolute -right-2.5 top-1/2 hidden h-5 w-5 -translate-y-1/2 place-items-center rounded-full bg-yellow text-[12px] font-bold text-white md:grid"
                  aria-hidden
                >
                  ›
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
