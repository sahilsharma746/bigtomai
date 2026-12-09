// Small dot + uppercase label shown above section titles.
export default function Eyebrow({ children, onDark }) {
  return (
    <p className="flex items-center gap-2">
      <span className="dot" />
      <span className="eyebrow" style={onDark ? { color: "rgba(246,244,240,.6)" } : undefined}>
        {children}
      </span>
    </p>
  );
}
