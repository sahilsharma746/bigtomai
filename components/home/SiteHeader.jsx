import Link from "next/link";
import { NavBar, ThemeToggle } from "@/components/ui";
import MobileMenu from "./MobileMenu";
import { headerNavLinks } from "./content";

// Sticky top nav. Below lg the links move into the hamburger menu.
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
        <ThemeToggle />
        <MobileMenu links={headerNavLinks} />
        <Link
          href="/onboarding"
          className="lift mono hidden rounded-full bg-yellow px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_8px_22px_rgba(79,70,229,0.30)] sm:inline-block"
        >
          Start onboarding
        </Link>
      </nav>
    </NavBar>
  );
}
