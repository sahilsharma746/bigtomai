"use client";

import { useState } from "react";
import { Btn, Panel, Status } from "@/components/ui";
import { errorText, inviteTeammate, useSession } from "@/lib/api";
import Field from "./Field";
import StepFooter from "./StepFooter";
import { EMAIL_PATTERN } from "./constants";

// Step 4 · Team (optional): send invites; shows invite links to copy when email isn't set up.
export default function TeamStep({ data, set, next }) {
  const [invitee, setInvitee] = useState({ name: "", email: "" });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [copiedId, setCopiedId] = useState("");
  const { token } = useSession();

  async function invite(event) {
    event.preventDefault();
    if (!token) {
      setError("Finish the Company step first, so invites come from your account");
      return;
    }
    if (!invitee.name.trim()) {
      setError("Add their name");
      return;
    }
    if (!EMAIL_PATTERN.test(invitee.email)) {
      setError("That email doesn’t look right");
      return;
    }
    if (data.team.some((member) => member.email.toLowerCase() === invitee.email.toLowerCase())) {
      setError("They’re already invited");
      return;
    }
    setSending(true);
    setError("");
    try {
      const result = await inviteTeammate(invitee.email.trim());
      set((draft) => ({
        ...draft,
        team: [
          ...draft.team,
          {
            id: result.invite_id,
            name: invitee.name.trim(),
            email: invitee.email.trim(),
            inviteUrl: result.invite_url,
            emailSent: result.email_sent,
          },
        ],
      }));
      setInvitee({ name: "", email: "" });
    } catch (err) {
      setError(errorText(err));
    }
    setSending(false);
  }

  async function copyInviteLink(member) {
    if (!member.inviteUrl) return;
    try {
      await navigator.clipboard.writeText(member.inviteUrl);
      setCopiedId(member.id);
    } catch {}
  }

  return (
    <Panel
      eyebrow="Step 4 · Team"
      title="Invite your team"
      sub="Optional. Everyone you invite can ask BigTom questions about your company’s data."
    >
      <form
        onSubmit={invite}
        className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] sm:items-end"
      >
        <Field label="Name">
          <input
            className="field"
            value={invitee.name}
            onChange={(e) => setInvitee({ ...invitee, name: e.target.value })}
          />
        </Field>
        <Field label="Email">
          <input
            className="field"
            type="email"
            value={invitee.email}
            onChange={(e) => setInvitee({ ...invitee, email: e.target.value })}
          />
        </Field>
        <Btn type="submit" kind="dark" disabled={sending}>
          {sending ? "Sending…" : "Send invite"}
        </Btn>
        {error && <p className="text-[13.5px] font-medium text-err sm:col-span-3">{error}</p>}
      </form>

      {data.team.length > 0 && (
        <ul className="mt-5 divide-y divide-rule overflow-hidden rounded-[18px] border border-rule">
          {data.team.map((member) => (
            <li className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 text-[14px]" key={member.id}>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{member.name}</span>
                <span className="block text-[13px] text-ink-2">{member.email}</span>
              </span>
              <Status tone={member.emailSent ? "ok" : "warn"}>
                {member.emailSent ? "Invite emailed" : "Invite pending"}
              </Status>
              {member.inviteUrl && !member.emailSent && (
                <button
                  type="button"
                  onClick={() => copyInviteLink(member)}
                  className="text-[13px] font-semibold underline underline-offset-2"
                >
                  {copiedId === member.id ? "Link copied" : "Copy invite link"}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      <StepFooter
        note={
          data.team.length
            ? data.team.some((member) => !member.emailSent)
              ? "Email isn’t set up yet, so share the invite links yourself. Each link works for 7 days."
              : "Invites are on their way. Each link works for 7 days."
            : "You can skip this and invite people later."
        }
        onNext={next}
        nextLabel={data.team.length ? "Continue" : "Skip for now"}
      />
    </Panel>
  );
}
