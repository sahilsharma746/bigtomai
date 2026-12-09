import Link from "next/link";
import { NavBar, ThemeToggle } from "@/components/ui";
import { BIGTOM_APP_URL } from "@/lib/config";

export const metadata = {
  title: "Privacy Policy — BigTom",
  description: "What BigTom collects, why, who it is shared with, and the choices you have.",
};

const LAST_UPDATED = "November 24, 2026";

function Section({ title, children }) {
  return (
    <section>
      <h2 className="mb-3 text-[21px] font-bold tracking-[-0.01em] text-ink">{title}</h2>
      {children}
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen pb-6">
      <NavBar>
        <nav className="ml-auto flex items-center gap-1.5">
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

      <article className="mx-auto max-w-[760px] px-4 pt-12 sm:px-6 sm:pt-16">
        <p className="mono text-[11px] font-bold uppercase tracking-[0.14em] text-yellow">Legal</p>
        <h1 className="mt-3 text-[clamp(32px,5vw,48px)] font-bold leading-[1.05] tracking-[-0.03em]">Privacy Policy</h1>
        <p className="mt-3 text-[14px] text-faded">Last updated {LAST_UPDATED}</p>

        {/* Child elements (a, b, li, ul, p) are styled by the [&_x] selectors below */}
        <div className="mt-10 space-y-10 text-[16px] leading-[1.7] text-ink-2 [&_a]:font-semibold [&_a]:text-yellow [&_a]:underline [&_b]:text-ink [&_li]:mt-2 [&_p+p]:mt-3 [&_p+ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul+p]:mt-4">
          <Section title="Who we are">
            <p>
              BigTom is a finance assistant for gas station and convenience store operators. It connects to your accounting
              data and answers questions about it in plain English. This policy covers bigtom.ai, the BigTom app, and the
              onboarding flow. “We” and “us” mean the BigTom team.
            </p>
          </Section>

          <Section title="What we collect">
            <ul>
              <li>
                <b>Account details:</b> your name, work email, phone number, company name and state, and a hashed password
                (or your Google identity if you sign in with Google).
              </li>
              <li>
                <b>Business data you connect:</b> records from QuickBooks Online (customers, vendors, invoices, bills,
                payments, accounts and reports) and from Google Sheets you choose to import.
              </li>
              <li>
                <b>What you ask:</b> your questions, the answers, and the queries we ran to produce them, so your chat
                history works and so we can debug problems.
              </li>
              <li>
                <b>Voice:</b> if you use voice or the avatar, your microphone audio is streamed live to our voice provider to
                understand you and reply. We do not keep recordings.
              </li>
              <li>
                <b>Calls and emails you start:</b> the number or address, the time, and the content of emails you approve
                before sending.
              </li>
              <li>
                <b>Technical data:</b> IP address, browser type, and logs of requests and errors, kept for security and
                troubleshooting.
              </li>
            </ul>
            <p>We do not sell your data, and we do not use advertising trackers.</p>
          </Section>

          <Section title="How we use it">
            <ul>
              <li>To run the service: sync your books, answer your questions, and export, email or call from an answer when you ask.</li>
              <li>To keep accounts secure, enforce usage limits, and investigate abuse.</li>
              <li>To support you and tell you about changes to the service.</li>
            </ul>
          </Section>

          <Section title="Service providers we share data with">
            <p>We share data only with the providers that run parts of BigTom for us, and only what each one needs:</p>
            <ul>
              <li>
                <b>Amazon Web Services:</b> hosting, databases and file storage.
              </li>
              <li>
                <b>OpenAI:</b> understanding your question, planning the query, and live voice conversations. Your data is
                sent through the API, which OpenAI does not use to train its models.
              </li>
              <li>
                <b>Simli:</b> renders the talking avatar from the assistant’s spoken audio.
              </li>
              <li>
                <b>Intuit (QuickBooks) and Google (Sheets, sign-in):</b> the sources you choose to connect.
              </li>
              <li>
                <b>Airbyte:</b> moves data from your connected sources into your workspace.
              </li>
              <li>
                <b>Twilio:</b> places phone calls you start. <b>SendGrid:</b> sends emails you approve.
              </li>
            </ul>
            <p>
              We may also disclose data if the law requires it, or as part of a merger or sale, in which case this policy
              continues to apply.
            </p>
          </Section>

          <Section title="Google user data">
            <p>
              With your permission, BigTom reads the Google Sheets you pick (read-only access) to import them into your
              workspace. BigTom’s use and transfer of information received from Google APIs adheres to the{" "}
              <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer">
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements. We do not use Google data for advertising, do not sell it, and do not
              use it to train AI models.
            </p>
          </Section>

          <Section title="How we keep it safe">
            <p>
              Each company is its own workspace, and data is kept separate per company. Connections to us are encrypted in
              transit, and OAuth tokens for QuickBooks and Google are stored encrypted. Access by our team is limited to what
              is needed to run and support the service.
            </p>
          </Section>

          <Section title="How long we keep it">
            <ul>
              <li>
                Synced business data stays while the connection is active. When you delete a connection, its synced data is
                permanently purged.
              </li>
              <li>Raw sync snapshots are kept for up to a year. Export download links expire after 30 days.</li>
              <li>When you ask us to close your account, we delete your workspace data, except what we must keep by law.</li>
            </ul>
          </Section>

          <Section title="Your choices and rights">
            <p>
              You can disconnect QuickBooks or Google at any time from the app, or revoke access from your Intuit or Google
              account. You can ask us to access, correct, export or delete your personal data by emailing{" "}
              <a href="mailto:privacy@bigtom.ai">privacy@bigtom.ai</a>. We answer within 30 days. Depending on where you live
              (for example California or the EU), you may have additional rights under local law, and we honor them.
            </p>
          </Section>

          <Section title="Children">
            <p>
              BigTom is a business tool and is not meant for anyone under 18. We do not knowingly collect data from children.
            </p>
          </Section>

          <Section title="Changes">
            <p>
              If we change this policy, we update the date at the top. For significant changes we tell account owners by
              email before they take effect.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              Questions about privacy: <a href="mailto:privacy@bigtom.ai">privacy@bigtom.ai</a>.
            </p>
          </Section>
        </div>
      </article>

      <footer className="mx-auto mt-16 flex max-w-[1240px] flex-wrap items-center justify-between gap-4 border-t border-rule px-4 py-6 sm:px-6">
        <p className="text-[12.5px] text-faded">© 2026 BigTom</p>
        <div className="flex gap-4 text-[13px] font-semibold text-ink-2">
          <Link href="/">Home</Link>
          <Link href="/onboarding">Onboarding</Link>
        </div>
      </footer>
    </main>
  );
}
