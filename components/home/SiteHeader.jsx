import Link from "next/link";
import { NavBar, ThemeToggle } from "@/components/ui";
import { BIGTOM_APP_URL } from "@/lib/config";
import { headerNavLinks } from "./content";

// Sticky top nav.
export default function SiteHeader() {
  return (
    <NavBar>
      <nav className="ml-auto flex items-center gap-1.5">
        {headerNavLinks.map(({ href, label }) => (
          <a
            href={href}
            className="mono hidden rounded-full px-3 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-2 hover:text-ink lg:block"
            key={href}
          >
            {label}
          </a>
        ))}
        <a
          href="#demo"
          className="mono hidden rounded-full px-3 py-2 text-[11px] font-bold uppercase tracking-[0.14em] text-ink-2 hover:text-ink sm:block"
        >
          Book a demo
        </a>
        <ThemeToggle />
        <a
          href={`${BIGTOM_APP_URL}/login`}
          className="mono rounded-full border border-rule-2 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-ink hover:bg-field"
        >
          Log in
        </a>
        <Link
          href="/onboarding"
          className="lift mono rounded-full bg-panel px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--panel-text)]"
        >
          Start onboarding
        </Link>
      </nav>
    </NavBar>
  );
}
