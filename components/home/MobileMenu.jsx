"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const itemClass =
  "mono block rounded-[12px] px-4 py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-ink-2 hover:bg-field hover:text-ink";

// Hamburger menu for screens where the header links are hidden (below lg).
// On phones (below sm) it also holds Start onboarding, which the header hides there.
export default function MobileMenu({ links }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onClick = (e) => !box.current?.contains(e.target) && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onClick);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={box} className="relative lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="lift grid h-9 w-9 shrink-0 place-items-center rounded-full border border-rule bg-field text-ink"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
          {open ? (
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          ) : (
            <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          )}
        </svg>
      </button>

      {open && (
        <div
          id="mobile-menu"
          className="pop absolute right-0 top-full z-40 mt-3 w-[220px] rounded-[20px] border border-rule bg-sheet p-2 shadow-[0_18px_44px_rgba(var(--shadow),0.18)]"
        >
          {links.map(({ href, label }) => (
            <a href={href} onClick={close} className={itemClass} key={href}>
              {label}
            </a>
          ))}
          <Link href="/onboarding" onClick={close} className={`${itemClass} text-yellow sm:hidden`}>
            Start onboarding
          </Link>
        </div>
      )}
    </div>
  );
}
