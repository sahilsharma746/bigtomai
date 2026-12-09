import SectionHeading from "./SectionHeading";
import SyncDemo from "./SyncDemo";
import { connectors, syncNotes } from "./content";

// "Connections & sync": copy and connector chips on the left, the Sync now demo on the right.
export default function ConnectionsSync() {
  return (
    <section className="mx-auto grid max-w-[1240px] items-center gap-10 px-4 pt-24 sm:px-6 lg:grid-cols-2">
      <div className="min-w-0">
        <SectionHeading
          eyebrow="Connections & sync"
          title="Connect once. Stay current."
          sub="A full historical sync when you connect, then incremental syncs once or twice a day, with Sync now whenever you need the latest. Each run shows its stages, rows and bytes, with logs if anything fails."
        />
        <ul className="mt-6 space-y-2.5 text-[14.5px] text-ink-2">
          {syncNotes.map((note) => (
            <li className="flex gap-2.5" key={note}>
              <span className="dot mt-[8px] shrink-0" />
              {note}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-2">
          {connectors.map(({ name, status }) => (
            <span
              className="flex items-center gap-2 rounded-full border border-rule bg-sheet px-3.5 py-1.5 text-[13px] font-semibold"
              key={name}
            >
              {name}
              <span
                className="text-[11.5px] font-normal"
                style={{ color: status === "Live" ? "var(--ok)" : "var(--faded)" }}
              >
                {status}
              </span>
            </span>
          ))}
        </div>
      </div>
      <SyncDemo />
    </section>
  );
}
