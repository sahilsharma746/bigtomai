// Square icon for a data source card. kind: "sheets" | "qb"
export default function SourceIcon({ kind }) {
  return (
    <span
      className="grid h-10 w-10 shrink-0 place-items-center rounded-[12px]"
      style={{
        background: kind === "sheets" ? "#1f8a5b" : "var(--panel)",
        color: "var(--panel-text)",
      }}
      aria-hidden
    >
      {kind === "sheets" && (
        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="3.5" y="2.5" width="13" height="15" rx="2" />
          <path d="M3.5 8h13M3.5 12.5h13M9 8v9.5" />
        </svg>
      )}
      {kind === "qb" && (
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        >
          <path d="M4 15V6M8 15V3M12 15v-6M16 15V8" />
          <path d="M2.5 17.5h15" />
        </svg>
      )}
    </span>
  );
}
