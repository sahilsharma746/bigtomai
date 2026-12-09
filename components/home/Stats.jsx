import { cardClass, darkCardClass } from "./styles";
import { stats } from "./content";

// Row of four stat cards under the hero. The first card is dark.
export default function Stats() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 pt-6 sm:px-6">
      <div className="stagger grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(({ value, label, note }, index) => {
          const isDark = index === 0;
          return (
            <div className={`${cardClass} p-5 ${isDark ? darkCardClass : ""}`} key={label}>
              <p
                className="mono text-[30px] font-bold leading-none"
                style={{ color: isDark ? "var(--yellow)" : undefined }}
              >
                {value}
              </p>
              <p className="mt-2 text-[15px] font-bold">{label}</p>
              <p className="mt-1 text-[13px]" style={{ color: isDark ? "rgba(246,244,240,.6)" : "var(--ink-2)" }}>
                {note}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
