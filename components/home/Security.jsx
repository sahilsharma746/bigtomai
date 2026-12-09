import SectionHeading from "./SectionHeading";
import { cardClass } from "./styles";
import { securityPoints } from "./content";

function ShieldIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M10 2.8 16 5v4.6c0 3.6-2.5 6.3-6 7.6-3.5-1.3-6-4-6-7.6V5Z" />
    </svg>
  );
}

// "Security": grid of shield cards.
export default function Security() {
  return (
    <section id="security" className="mx-auto max-w-[1240px] px-4 pt-24 sm:px-6">
      <SectionHeading eyebrow="Security" title="Built like it’s holding someone’s books. Because it is." />
      <div className="stagger mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {securityPoints.map(({ title, body }) => (
          <div className={`${cardClass} p-6`} key={title}>
            <span
              className="grid h-9 w-9 place-items-center rounded-full"
              style={{ background: "var(--yellow-wash)", color: "var(--yellow)" }}
              aria-hidden
            >
              <ShieldIcon />
            </span>
            <p className="mt-4 text-[16.5px] font-bold">{title}</p>
            <p className="mt-1.5 text-[14px] leading-relaxed text-ink-2">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
