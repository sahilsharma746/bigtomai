import SectionHeading from "./SectionHeading";
import { cardClass } from "./styles";
import { faqs } from "./content";

// FAQ accordion (native <details>).
export default function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-[920px] px-4 pt-24 sm:px-6">
      <SectionHeading eyebrow="Questions" title="Things people ask before they connect." />
      <div className="mt-8 grid gap-2.5">
        {faqs.map(({ question, answer }) => (
          <details
            className={`${cardClass} group px-5 py-4 [&_summary::-webkit-details-marker]:hidden`}
            key={question}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16px] font-bold">
              {question}
              <span
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-canopy text-[16px] transition-transform group-open:rotate-45"
                aria-hidden
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink-2">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
