// Visual on/off switch knob (the parent button carries role="switch").
export default function Toggle({ on }) {
  return (
    <span
      className="relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors"
      style={{ background: on ? "var(--yellow)" : "var(--rule-2)" }}
      aria-hidden
    >
      <span
        className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all"
        style={{ left: on ? 22 : 2 }}
      />
    </span>
  );
}
