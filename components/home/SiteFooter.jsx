import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="mx-auto mt-10 flex max-w-[1240px] flex-wrap items-center justify-between gap-4 border-t border-rule px-4 py-6 sm:px-6">
      <p className="text-[12.5px] text-faded">
        Prototype. The company, customers and figures shown are invented for demonstration.
      </p>
      <div className="flex gap-4 text-[13px] font-semibold text-ink-2">
        {/* <a href="#answers">Answers</a> (section hidden for now) */}
        <a href="#security">Security</a>
        <a href="#faq">FAQ</a>
        <Link href="/onboarding">Onboarding</Link>
        <Link href="/privacy">Privacy</Link>
      </div>
    </footer>
  );
}
