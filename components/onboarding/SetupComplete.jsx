"use client";

import { appLink, BIGTOM_APP_URL } from "@/lib/api";

// Shown in place of the Review step once "Finish setup" is clicked.
export default function SetupComplete({ data }) {
  const otherTools = data.sources.others;
  // [text, done]
  const nextSteps = [
    ["Data checked and imported", true],
    [otherTools.length ? `We’ll contact you to connect ${otherTools.join(", ")}` : "No other tools to connect", true],
    [
      data.team.length
        ? `${data.team.length} invite${data.team.length === 1 ? "" : "s"} sent`
        : "Invite your team any time from settings",
      !!data.team.length,
    ],
    ["Assistant ready to answer questions", false],
  ];

  return (
    <section className="rise overflow-hidden rounded-[28px] border border-edge bg-sheet shadow-[0_18px_50px_rgba(var(--shadow),0.07)]">
      <div className="px-5 py-8 sm:px-8 sm:py-9">
        <div className="pop grid h-14 w-14 place-items-center rounded-full bg-ok text-white shadow-[0_10px_24px_rgba(31,138,91,.3)]">
          <svg width="24" height="24" viewBox="0 0 12 12" aria-hidden>
            <path
              d="M2.5 6.2 5 8.6 9.6 3.6"
              fill="none"
              stroke="#fff"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <p className="mt-5 text-[28px] font-bold leading-[1.05] tracking-[-0.02em] sm:text-[36px]">
          {"You’re set up, "}
          {data.company.contactName.split(" ")[0] || "thanks"}.
        </p>
        <p className="mt-2 max-w-[56ch] text-[15.5px] leading-relaxed text-ink-2">
          {"We’re indexing your data now. We’ll email "}
          {data.company.contactEmail}
          {" when the assistant is ready to take questions, usually within one business day."}
        </p>
        <ol className="stagger mt-6 space-y-3">
          {nextSteps.map(([text, done], index) => (
            <li className="flex items-center gap-3 text-[15px]" key={index}>
              <span
                className="grid h-6 w-6 place-items-center rounded-full"
                style={{ background: done ? "var(--ok)" : "var(--canopy-2)" }}
              >
                {done ? (
                  <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden>
                    <path
                      d="M2.5 6.2 5 8.6 9.6 3.6"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <span className="h-2 w-2 rounded-full bg-faded" />
                )}
              </span>
              <span className={done ? "" : "text-ink-2"}>{text}</span>
            </li>
          ))}
        </ol>
        <div className="mt-7 flex flex-wrap gap-2">
          {/* Full-page navigation to the BigTom app (not a Next.js route) */}
          <a
            href={`${BIGTOM_APP_URL}/dashboard`}
            onClick={(event) => {
              event.preventDefault();
              window.location.assign(appLink("/dashboard"));
            }}
            className="lift rounded-full bg-yellow px-6 py-2.5 text-[15px] font-semibold text-white shadow-[0_8px_22px_rgba(13,148,136,0.30)]"
          >
            Go to dashboard
          </a>
        </div>
      </div>
    </section>
  );
}
