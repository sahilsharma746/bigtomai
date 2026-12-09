"use client";

import { useEffect, useState } from "react";
import { Label, Panel } from "@/components/ui";
import { errorText, toE164, updateMe, updateOrg, useSession } from "@/lib/api";
import StepFooter from "./StepFooter";
import Toggle from "./Toggle";
import { ASSISTANT_PERMISSIONS } from "./constants";
import { validateAssistant } from "./helpers";

// Step 3 · Assistant: allow emails / calls, sender details, and an example email preview.
export default function AssistantStep({ data, set, next }) {
  const assistant = data.assistant;
  const [showErrors, setShowErrors] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const { token } = useSession();
  // Any edit marks the settings as unsaved again.
  const updateAssistant = (changes) =>
    set((draft) => ({ ...draft, assistant: { ...draft.assistant, ...changes, saved: false } }));
  const errors = validateAssistant(data);

  async function save() {
    setShowErrors(true);
    if (Object.keys(errors).length) return;
    if (!token) {
      setError("Finish the Company step first, so these save to your account.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      await updateOrg({
        assistant_allow_email: assistant.email,
        assistant_allow_calls: assistant.calls,
        ...(assistant.email
          ? {
              assistant_email_from_name: assistant.fromName.trim(),
              assistant_email_reply_to: assistant.replyTo.trim(),
            }
          : {}),
      });
      const phone = assistant.calls ? toE164(assistant.phone) : null;
      if (phone) await updateMe({ phone_number: phone });
      set((draft) => ({ ...draft, assistant: { ...draft.assistant, saved: true } }));
      next();
    } catch (err) {
      setError(errorText(err));
    }
    setSaving(false);
  }

  // Prefill sender details and phone from the Company step the first time.
  useEffect(() => {
    if (assistant.fromName || assistant.replyTo || !data.company.contactEmail) return;
    set((draft) => ({
      ...draft,
      assistant: {
        ...draft.assistant,
        fromName: draft.company.dba || draft.company.legalName,
        replyTo: draft.company.contactEmail,
        phone: draft.assistant.phone || draft.company.contactPhone,
      },
    }));
  }, [assistant.fromName, assistant.replyTo, data.company, set]);

  return (
    <Panel
      eyebrow="Step 3 · Assistant"
      title="What BigTom can do for you"
      sub="Choose what the assistant is allowed to do. You can change this any time, and nothing goes out without your say-so."
    >
      <ul className="stagger grid gap-2">
        {ASSISTANT_PERMISSIONS.map((permission) => (
          <li key={permission.key}>
            <button
              type="button"
              role="switch"
              aria-checked={assistant[permission.key]}
              onClick={() => updateAssistant({ [permission.key]: !assistant[permission.key] })}
              className="lift flex w-full items-start gap-4 rounded-[18px] border-[1.5px] bg-field px-4 py-3.5 text-left"
              style={{ borderColor: assistant[permission.key] ? "var(--ink)" : "var(--rule-2)" }}
            >
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-bold">{permission.title}</span>
                <span className="mt-0.5 block text-[13px] leading-snug text-ink-2">{permission.body}</span>
              </span>
              <Toggle on={assistant[permission.key]} />
            </button>
          </li>
        ))}
      </ul>

      {assistant.calls && (
        <div className="pop mt-5 max-w-[320px]">
          <Label required hint="BigTom rings this number first, then connects you">
            Your phone number
          </Label>
          <input
            className="field mono mt-1.5"
            inputMode="tel"
            aria-invalid={showErrors && !!errors.phone}
            value={assistant.phone}
            onChange={(e) => updateAssistant({ phone: e.target.value })}
            placeholder="(281) 555-0142"
          />
          {showErrors && errors.phone && <p className="mt-1 text-[13px] text-err">{errors.phone}</p>}
        </div>
      )}

      {assistant.email && (
        <div className="pop mt-5 grid gap-4 sm:grid-cols-2">
          <div>
            <Label required hint="Shown as the sender on every email">
              From name
            </Label>
            <input
              className="field mt-1.5"
              aria-invalid={showErrors && !!errors.fromName}
              value={assistant.fromName}
              onChange={(e) => updateAssistant({ fromName: e.target.value })}
            />
            {showErrors && errors.fromName && <p className="mt-1 text-[13px] text-err">{errors.fromName}</p>}
          </div>
          <div>
            <Label required hint="Where suppliers’ replies land">
              Reply-to email
            </Label>
            <input
              className="field mt-1.5"
              type="email"
              aria-invalid={showErrors && !!errors.replyTo}
              value={assistant.replyTo}
              onChange={(e) => updateAssistant({ replyTo: e.target.value })}
            />
            {showErrors && errors.replyTo && <p className="mt-1 text-[13px] text-err">{errors.replyTo}</p>}
          </div>
        </div>
      )}

      {/* Example email the assistant would draft */}
      {assistant.email && (
        <div className="mt-5">
          <p className="text-[13.5px] font-semibold">
            {"Before anything is sent, you’ll see this "}
            <span className="font-normal text-faded">· example</span>
          </p>
          <div className="mt-2 overflow-hidden rounded-[20px] border border-rule bg-field">
            <div className="grid gap-1 border-b border-rule px-4 py-3 text-[13px]">
              <p>
                <span className="text-faded">From</span> <b>{assistant.fromName || "Your company"}</b>{" "}
                <span className="text-faded">
                  {"· replies to "}
                  {assistant.replyTo || "you"}
                </span>
              </p>
              <p>
                <span className="text-faded">To</span>
                {" Gulf Coast Fuel Supply · dispatch@gcfs.example"}
              </p>
              <p>
                <span className="text-faded">Subject</span> <b>BOL 778213: 8,500 gal billed, 8,212 gal received</b>
              </p>
            </div>
            <div className="px-4 py-3 text-[14px] leading-relaxed text-ink-2">
              Hi, our tank gauge at store 102 shows 288 gallons less than the bill for the 1 Oct regular load. PO and
              gauge report attached. Could you take a look and send a corrected invoice?
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="mono rounded-[10px] border border-rule bg-canopy px-2.5 py-1 text-[12px]">
                  PO-10482.pdf
                </span>
                <span className="mono rounded-[10px] border border-rule bg-canopy px-2.5 py-1 text-[12px]">
                  store102-tank-report.xlsx
                </span>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-rule bg-canopy px-4 py-2.5 text-[12.5px] text-ink-2">
              <span>BigTom asks: “Send this to Gulf Coast Fuel Supply?”</span>
              <span className="flex gap-1.5">
                <span className="rounded-full bg-panel px-3 py-1 font-semibold text-white">Send</span>
                <span className="rounded-full border border-rule-2 bg-field px-3 py-1 font-semibold">Edit</span>
              </span>
            </div>
          </div>
          {data.sources.quickbooks.connected && (
            <p className="mt-2 text-[12.5px] text-faded">
              Vendor and customer contact details come in from QuickBooks, so BigTom knows who to write to.
            </p>
          )}
        </div>
      )}

      {error && (
        <p className="pop mt-5 rounded-[14px] bg-err-wash px-3 py-2 text-[13.5px] font-medium text-err">{error}</p>
      )}
      <StepFooter
        note={assistant.saved ? "Saved." : "These settings apply to everyone on your team."}
        nextLabel={saving ? "Saving…" : "Save and continue"}
        disabled={saving}
        onNext={save}
      />
    </Panel>
  );
}
