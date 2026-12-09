"use client";

import { useState } from "react";
import { Label, Panel } from "@/components/ui";
import { ApiError, errorText, login, signup, toE164, updateMe, updateOrg, useSession } from "@/lib/api";
import { businessTypes, usStates } from "@/lib/data";
import Field from "./Field";
import StepFooter from "./StepFooter";
import { validateCompany } from "./helpers";

// Step 1 · Company: company details + main contact. Creates the BigTom account
// (or signs in) when not signed in yet, then saves the org and profile.
export default function CompanyStep({ data, set, next }) {
  const [showErrors, setShowErrors] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const { token } = useSession();
  const signedIn = !!token;
  const company = data.company;
  const errors = validateCompany(data, signedIn);

  async function submit() {
    setShowErrors(true);
    if (Object.keys(errors).length) return;
    setSaving(true);
    setError("");
    try {
      if (!signedIn) {
        const credentials = { email: company.contactEmail.trim(), password: company.password };
        try {
          await signup({ org_name: company.legalName.trim(), full_name: company.contactName.trim(), ...credentials });
        } catch (err) {
          // 409 = account already exists: try signing in with the same email/password instead.
          if (!(err instanceof ApiError && err.status === 409)) throw err;
          try {
            await login(credentials);
          } catch (loginErr) {
            throw loginErr instanceof ApiError && loginErr.status === 401
              ? new Error(`${credentials.email} already has a BigTom account, and that password doesn’t match it.`)
              : loginErr;
          }
        }
      }
      await updateOrg({ name: company.legalName.trim(), hq_state: company.hqState || null });
      const phone = toE164(company.contactPhone);
      await updateMe({ full_name: company.contactName.trim(), ...(phone ? { phone_number: phone } : {}) });
      // Never keep the password in the draft once the account exists.
      set((draft) => ({ ...draft, passwordSet: true, company: { ...draft.company, password: "", confirm: "" } }));
      next();
    } catch (err) {
      setError(errorText(err));
    } finally {
      setSaving(false);
    }
  }

  const setField = (field, value) =>
    set((draft) => ({ ...draft, company: { ...draft.company, [field]: value } }));
  // Errors only show after the first Continue click.
  const errorFor = (field) => (showErrors && errors[field] ? errors[field] : "");

  return (
    <Panel
      eyebrow="Step 1 · Company"
      title="Your company"
      sub="Who you are and who we should talk to. This is what your assistant will call you."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Legal name" required err={errorFor("legalName")}>
          <input
            className="field"
            aria-invalid={!!errorFor("legalName")}
            value={company.legalName}
            onChange={(e) => setField("legalName", e.target.value)}
            placeholder="e.g. Lone Star Fuel Stops LLC"
          />
        </Field>
        <Field label="Doing business as" hint="If customers know you by another name">
          <input className="field" value={company.dba} onChange={(e) => setField("dba", e.target.value)} />
        </Field>
        <div className="sm:col-span-2">
          <Label required>What kind of business are you?</Label>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {businessTypes.map((type) => (
              <button
                type="button"
                onClick={() => setField("businessType", type.id)}
                className="lift rounded-[18px] border-[1.5px] px-4 py-3 text-left"
                style={{
                  borderColor: company.businessType === type.id ? "var(--ink)" : "var(--rule-2)",
                  background: company.businessType === type.id ? "var(--yellow-wash)" : "var(--field)",
                }}
                key={type.id}
              >
                <span className="block text-[15px] font-semibold">{type.label}</span>
                <span className="block text-[13px] text-ink-2">{type.hint}</span>
              </button>
            ))}
          </div>
          {errorFor("businessType") && <p className="mt-1.5 text-[13px] text-err">{errorFor("businessType")}</p>}
        </div>
        <Field label="Headquarters state" hint="Optional">
          <select className="field" value={company.hqState} onChange={(e) => setField("hqState", e.target.value)}>
            <option value="">Choose</option>
            {usStates.map((state) => (
              <option key={state}>{state}</option>
            ))}
          </select>
        </Field>
        <Field label="Number of stations" hint="Roughly is fine">
          <input
            className="field"
            inputMode="numeric"
            value={company.siteCount}
            onChange={(e) => setField("siteCount", e.target.value.replace(/\D/g, ""))}
          />
        </Field>
        <Field label="Main contact" required err={errorFor("contactName")}>
          <input
            className="field"
            aria-invalid={!!errorFor("contactName")}
            value={company.contactName}
            onChange={(e) => setField("contactName", e.target.value)}
          />
        </Field>
        <Field label="Email" required err={errorFor("contactEmail")}>
          <input
            className="field"
            type="email"
            aria-invalid={!!errorFor("contactEmail")}
            value={company.contactEmail}
            onChange={(e) => setField("contactEmail", e.target.value)}
          />
        </Field>
        <Field label="Phone">
          <input
            className="field"
            inputMode="tel"
            value={company.contactPhone}
            onChange={(e) => setField("contactPhone", e.target.value)}
          />
        </Field>
      </div>

      {signedIn ? (
        <p className="mt-6 border-t border-rule pt-5 text-[13.5px] text-ink-2">
          Signed in to BigTom. Changes here are saved to your account when you continue.
        </p>
      ) : (
        <div className="mt-6 border-t border-rule pt-5">
          <p className="text-[15px] font-bold">Your password</p>
          <p className="mt-0.5 text-[13px] text-ink-2">
            {"You’ll sign in with "}
            {company.contactEmail || "your email"}
            {" and this password."}
            {data.passwordSet &&
              !company.password &&
              " A password is already set. Type a new one only if you want to change it."}
          </p>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <Field label="Password" required={!data.passwordSet} err={errorFor("password")}>
              <span className="relative block">
                <input
                  className="field pr-16"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  aria-invalid={!!errorFor("password")}
                  value={company.password}
                  onChange={(e) => setField("password", e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((shown) => !shown)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[12.5px] font-semibold text-ink-2"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </span>
            </Field>
            <Field label="Confirm password" required={!data.passwordSet} err={errorFor("confirm")}>
              <input
                className="field"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                aria-invalid={!!errorFor("confirm")}
                value={company.confirm}
                onChange={(e) => setField("confirm", e.target.value)}
              />
            </Field>
          </div>
          <p className="mt-2 text-[12.5px] text-faded">At least 8 characters, with a letter and a number.</p>
        </div>
      )}

      {error && (
        <p className="pop mt-5 rounded-[14px] bg-err-wash px-3 py-2 text-[13.5px] font-medium text-err">{error}</p>
      )}
      <StepFooter
        onNext={submit}
        disabled={saving}
        nextLabel={saving ? (signedIn ? "Saving…" : "Creating your account…") : "Continue"}
      />
    </Panel>
  );
}
