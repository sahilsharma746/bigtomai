import SectionHeading from "./SectionHeading";
import { cardClass } from "./styles";
import { teamMembers } from "./content";

// "Workspaces & team": copy on the left, a mock team list on the right.
export default function Workspaces() {
  return (
    <section className="mx-auto grid max-w-[1240px] items-center gap-8 px-4 pt-24 sm:px-6 lg:grid-cols-2">
      <SectionHeading
        eyebrow="Workspaces & team"
        title="One workspace per company. Your people in it."
        sub="Sign up with email or Google. Each company gets its own workspace with its name, timezone and home currency. Invite teammates by link and remove them whenever you like."
      />
      <div className={`${cardClass} min-w-0 p-5 sm:p-6`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[15px] font-bold">Lone Star Fuel Stops LLC</p>
          <span className="mono text-[11.5px] text-ink-2">America/Chicago · USD</span>
        </div>
        <ul className="mt-4 divide-y divide-rule">
          {teamMembers.map(({ name, role, initials }) => {
            const isPending = role === "Invite pending";
            return (
              <li className="flex items-center gap-3 py-2.5" key={name}>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-panel text-[11px] font-bold text-[var(--panel-text)]">
                  {initials}
                </span>
                <span className="min-w-0 flex-1 text-[14px] font-semibold">{name}</span>
                <span
                  className="rounded-full px-2.5 py-0.5 text-[12px] font-semibold"
                  style={{
                    background: isPending ? "var(--warn-wash)" : "var(--canopy)",
                    color: isPending ? "var(--warn)" : "var(--ink-2)",
                  }}
                >
                  {role}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
