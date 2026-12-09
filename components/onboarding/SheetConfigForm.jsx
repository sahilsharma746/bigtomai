"use client";

import { useState } from "react";
import { Btn, Label } from "@/components/ui";
import { errorText, submitConnectionConfig } from "@/lib/api";

// After Google sign-in: one input per field in the connector's config schema (e.g. spreadsheet_url).
export default function SheetConfigForm({ connectionId, schema, onDone }) {
  const [values, setValues] = useState({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const fields = Object.entries(schema?.properties ?? {});

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await submitConnectionConfig(connectionId, values);
      onDone();
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-4 space-y-4">
      <p className="text-[13.5px] text-ink-2">Share the sheet with view access, then paste its link.</p>
      {fields.map(([name, field]) => (
        <div key={name}>
          <Label required={schema?.required?.includes(name)}>{field.title ?? name}</Label>
          <input
            className="field mono mt-1.5 text-[13px]"
            required={schema?.required?.includes(name)}
            value={values[name] ?? ""}
            onChange={(event) => setValues((prev) => ({ ...prev, [name]: event.target.value }))}
            placeholder={name === "spreadsheet_url" ? "https://docs.google.com/spreadsheets/d/…" : undefined}
          />
        </div>
      ))}
      {error && <p className="pop text-[12.5px] text-err">{error}</p>}
      <Btn type="submit" kind="dark" disabled={busy} className="!py-2 text-[14px]">
        {busy ? "Checking access…" : "Continue"}
      </Btn>
    </form>
  );
}
