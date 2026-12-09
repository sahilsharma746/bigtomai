import SectionHeading from "./SectionHeading";
import { cardClass, darkCardClass } from "./styles";
import { answerActions } from "./content";

// "Act on answers": export / email / call cards. The last card is dark.
export default function ActOnAnswers() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 pt-24 sm:px-6">
      <SectionHeading eyebrow="Act on answers" title="Don’t just read it. Do something about it." />
      <div className="stagger mt-9 grid gap-4 md:grid-cols-3">
        {answerActions.map(({ title, body, tag }, index) => {
          const isDark = index === 2;
          return (
            <div className={`lift ${cardClass} p-6 ${isDark ? darkCardClass : ""}`} key={title}>
              <span
                className="mono inline-block rounded-[10px] px-2.5 py-1 text-[11.5px]"
                style={{ background: isDark ? "rgba(255,255,255,.08)" : "var(--canopy)" }}
              >
                {tag}
              </span>
              <p className="mt-5 text-[19px] font-bold">{title}</p>
              <p
                className="mt-2 text-[14.5px] leading-relaxed"
                style={{ color: isDark ? "rgba(246,244,240,.65)" : "var(--ink-2)" }}
              >
                {body}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
