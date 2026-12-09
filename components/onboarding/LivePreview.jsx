import { PREVIEW_QUESTIONS } from "./constants";
import { hasConnectedData } from "./helpers";

// Right-hand "Live preview" card: example questions unlock once a data source is connected.
export default function LivePreview({ data }) {
  const unlocked = hasConnectedData(data);
  return (
    <aside className="rise min-w-0 self-start lg:sticky lg:top-24" style={{ animationDelay: ".1s" }}>
      <div className="rounded-[28px] bg-panel p-6 text-white shadow-[0_24px_50px_rgba(var(--shadow),0.22)]">
        <p className="flex items-center gap-2">
          <span className="dot ring" />
          <span className="eyebrow text-[10px] text-white/60">Live preview</span>
        </p>
        <p className="mt-2 text-[20px] font-bold tracking-[-0.02em]">Your assistant will answer</p>
        <p className="mt-1 text-[13px] text-white/55">
          {unlocked
            ? [
                data.sources.quickbooks.connected &&
                  `QuickBooks${data.sources.quickbooks.company ? ` (${data.sources.quickbooks.company})` : ""}`,
                data.sources.sheets.connected &&
                  `Google Sheets${data.sources.sheets.name ? ` (${data.sources.sheets.name})` : ""}`,
              ]
                .filter(Boolean)
                .join(" and ") + " connected."
            : "Questions appear here as your data comes in."}
        </p>
        <ul className="mt-4 space-y-2">
          {PREVIEW_QUESTIONS.map((question) => (
            <li
              className={`rounded-[14px] px-3.5 py-2.5 text-[13.5px] leading-snug ${unlocked ? "unlocked" : ""}`}
              style={{
                background: unlocked ? "rgba(13,148,136,.16)" : "rgba(255,255,255,.04)",
                color: unlocked ? "var(--panel-text)" : "rgba(255,255,255,.35)",
              }}
              key={question}
            >
              {unlocked ? (
                `“${question}”`
              ) : (
                <span className="flex items-center gap-2">
                  <LockIcon />
                  {question}
                </span>
              )}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[12px] text-white/45">
          Locked questions open up as you connect Google Sheets or QuickBooks.
        </p>
      </div>
    </aside>
  );
}

function LockIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden className="shrink-0">
      <rect x="2" y="5.5" width="8" height="5.5" rx="1.2" fill="currentColor" />
      <path d="M3.8 5.5V4a2.2 2.2 0 0 1 4.4 0v1.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
