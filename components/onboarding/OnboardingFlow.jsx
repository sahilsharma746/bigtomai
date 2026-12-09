"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Btn, NavBar, ThemeToggle } from "@/components/ui";
import { getMe, refreshSession, useSession } from "@/lib/api";
import { demoCompany, emptyOnboarding, ONBOARDING_KEY } from "@/lib/data";
import AssistantStep from "./AssistantStep";
import CompanyStep from "./CompanyStep";
import DataStep from "./DataStep";
import LivePreview from "./LivePreview";
import ReviewStep from "./ReviewStep";
import StepNav from "./StepNav";
import TeamStep from "./TeamStep";
import { ONBOARDING_STEPS } from "./constants";
import { formatUsPhone, isStepComplete } from "./helpers";

// The /onboarding wizard: holds the draft, saves it to localStorage, and renders the current step.
export default function OnboardingFlow() {
  const [data, setData] = useState(emptyOnboarding);
  const [step, setStep] = useState(0);
  const [hydrated, setHydrated] = useState(false);
  const { token } = useSession();
  const signedIn = !!token;

  // Restore the saved draft (after first paint). Returning from an OAuth redirect jumps to Connect data.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem(ONBOARDING_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          setData({ ...emptyOnboarding(), ...parsed.data });
          setStep(parsed.step ?? 0);
        }
      } catch {}
      if (new URLSearchParams(window.location.search).has("connector_key")) setStep(1);
      setHydrated(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  // If already signed in, fill the draft from the account (account values win for name/email).
  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!(await refreshSession()) || cancelled) return;
      try {
        const { user, organization } = await getMe();
        if (cancelled) return;
        setData((draft) => ({
          ...draft,
          passwordSet: true,
          company: {
            ...draft.company,
            legalName: draft.company.legalName || organization.name,
            hqState: draft.company.hqState || organization.hq_state || "",
            contactName: user.full_name,
            contactEmail: user.email,
            contactPhone: draft.company.contactPhone || formatUsPhone(user.phone_number) || "",
          },
          assistant: {
            ...draft.assistant,
            email: organization.assistant_allow_email,
            calls: organization.assistant_allow_calls,
            fromName: organization.assistant_email_from_name ?? draft.assistant.fromName,
            replyTo: organization.assistant_email_reply_to ?? draft.assistant.replyTo,
            phone: draft.assistant.phone || formatUsPhone(user.phone_number) || "",
          },
        }));
      } catch {}
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Save the draft + current step on every change (passwords are never stored).
  useEffect(() => {
    if (!hydrated) return;
    const toSave = { ...data, company: { ...data.company, password: "", confirm: "" } };
    try {
      localStorage.setItem(ONBOARDING_KEY, JSON.stringify({ data: toSave, step }));
    } catch {}
  }, [data, step, hydrated]);

  const update = useCallback((updater) => setData((draft) => updater(draft)), []);
  const goToStep = (index) => {
    setStep(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Progress bar counts required steps only (not Team, not Review).
  const doneCount = ONBOARDING_STEPS.filter(
    (s) => !("optional" in s) && s.id !== "review" && isStepComplete(s.id, data, signedIn),
  ).length;
  const requiredCount = ONBOARDING_STEPS.filter((s) => !("optional" in s) && s.id !== "review").length;
  const stepProps = {
    data,
    set: update,
    next: () => goToStep(Math.min(step + 1, ONBOARDING_STEPS.length - 1)),
  };
  const stepId = ONBOARDING_STEPS[step].id;

  return (
    <main className="min-h-screen">
      <NavBar>
        <span className="hidden text-[13px] font-semibold text-ink-2 sm:block">Account setup</span>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <span className="mono hidden text-[11.5px] text-ink-2 sm:inline">
            {doneCount}/{requiredCount}
          </span>
          <div className="h-2 w-16 overflow-hidden rounded-full bg-canopy-2 sm:w-36">
            <div
              className="h-full rounded-full bg-yellow transition-all duration-700 ease-out"
              style={{ width: `${(doneCount / requiredCount) * 100}%` }}
            />
          </div>
          <ThemeToggle />
          <Link
            href="/"
            className="lift mono whitespace-nowrap rounded-full bg-panel px-3 py-2.5 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[var(--panel-text)] sm:px-4 sm:text-[11px]"
          >
            Save & exit
          </Link>
        </div>
      </NavBar>

      {/* Demo banner: only until a legal name is entered */}
      {!data.company.legalName && (
        <div className="mx-auto max-w-[1240px] px-3 pt-4 sm:px-6">
          <div className="rise flex flex-wrap items-center justify-between gap-3 rounded-[22px] border border-edge bg-sheet/70 px-5 py-3.5 shadow-[0_8px_24px_rgba(var(--shadow),0.05)] backdrop-blur">
            <p className="text-[14px] text-ink-2">
              <span className="dot mr-2 align-middle" />
              <b className="text-ink">Showing this to someone?</b>
              {" Fill the company with a six-store Texas operator, then connect the demo sheet and QuickBooks."}
            </p>
            <Btn
              kind="ghost"
              type="button"
              onClick={() => setData((draft) => ({ ...draft, company: { ...demoCompany }, passwordSet: true }))}
              className="!py-1.5 text-[14px]"
            >
              Use demo company
            </Btn>
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-[1240px] gap-4 px-3 py-4 sm:gap-6 sm:px-6 sm:py-6 lg:grid-cols-[210px_minmax(0,1fr)_290px]">
        <StepNav data={data} currentStep={step} signedIn={signedIn} onSelect={goToStep} />
        {/* key remounts the step (and replays its entrance animation) on every step change */}
        <div className="min-w-0" key={stepId}>
          {stepId === "company" && <CompanyStep {...stepProps} />}
          {stepId === "data" && <DataStep {...stepProps} />}
          {stepId === "assistant" && <AssistantStep {...stepProps} />}
          {stepId === "team" && <TeamStep {...stepProps} />}
          {stepId === "review" && <ReviewStep data={data} set={update} go={goToStep} signedIn={signedIn} />}
        </div>
        <LivePreview data={data} />
      </div>
      <p className="mx-auto max-w-[1240px] px-4 pb-8 text-[12.5px] text-faded sm:px-6">
        Your company, assistant settings, team invites, Google Sheets and QuickBooks connections are all saved to your
        BigTom account.
      </p>
    </main>
  );
}
