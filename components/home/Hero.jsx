import AssistantIntro from "./AssistantIntro";
// Hidden for now with the chat demo below. Uncomment to bring back.
// import HeroChatDemo from "./HeroChatDemo";
// import { heroBadges, worksWith } from "./content";

// function CheckIcon() {
//   return (
//     <svg width="10" height="10" viewBox="0 0 12 12">
//       <path
//         d="M2.5 6.2 5 8.6 9.6 3.6"
//         fill="none"
//         stroke="#fff"
//         strokeWidth="2"
//         strokeLinecap="round"
//         strokeLinejoin="round"
//       />
//     </svg>
//   );
// }

// Hero: assistant intro with CTAs. (Chat demo with floating badges and "Works with" strip hidden for now.)
export default function Hero() {
  return (
    <section className="relative px-4 pt-8 sm:px-6 sm:pt-10">
      {/* Fills the first screen (minus header and top padding) so the next section starts after a scroll. */}
      <div className="flex min-h-[calc(100svh-7rem)] flex-col justify-center">
        <AssistantIntro />
      </div>

      {/* <div className="relative mx-auto mt-14 max-w-[1140px] sm:mt-16">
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
      </div> */}
    </section>
  );
}
