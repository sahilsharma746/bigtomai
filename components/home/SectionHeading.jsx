import Eyebrow from "./Eyebrow";

// Eyebrow + big title + optional subtitle. Pass onDark inside dark panels.
export default function SectionHeading({ eyebrow, title, sub, onDark }) {
  return (
    <div className="max-w-[760px]">
      <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow>
      <h2 className="mt-3 text-[clamp(30px,4.2vw,50px)] font-bold leading-[1.02] tracking-[-0.02em]">{title}</h2>
      {sub && (
        <p
          className="mt-4 max-w-[60ch] text-[16.5px] leading-relaxed"
          style={{ color: onDark ? "rgba(246,244,240,.68)" : "var(--ink-2)" }}
        >
          {sub}
        </p>
      )}
    </div>
  );
}
