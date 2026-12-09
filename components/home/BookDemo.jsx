"use client";

import { useState } from "react";
import Link from "next/link";
import { Btn, Label } from "@/components/ui";
import SectionHeading from "./SectionHeading";
import { stationCountOptions } from "./content";

const EMAIL_PATTERN = /^\S+@\S+\.\S+$/;

// "Book a demo": dark panel with the request form. Submitting only shows a thank-you (nothing is sent).
export default function BookDemo() {
  const [form, setForm] = useState({ name: "", company: "", email: "", stations: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const updateField = (field) => (event) => setForm({ ...form, [field]: event.target.value });

  function handleSubmit(event) {
    event.preventDefault();
    if (!(form.name.trim() && form.company.trim())) {
      setError("Add your name and company so we know who to call.");
      return;
    }
    if (!EMAIL_PATTERN.test(form.email)) {
      setError("That email doesn’t look right.");
      return;
    }
    setError("");
    setSubmitted(true);
  }

  return (
    <section id="demo" className="px-3 pt-24 sm:px-6">
      <div className="mx-auto grid max-w-[1240px] gap-8 rounded-[28px] bg-panel px-5 py-8 text-[var(--panel-text)] sm:rounded-[36px] sm:px-12 sm:py-14 lg:grid-cols-2">
        <div>
          <SectionHeading
            onDark
            eyebrow="Book a demo"
            title="Rather see it first?"
            sub="We’ll walk you through BigTom on ten years of sample books from a six-store Texas operator, then on a slice of your own if you like."
          />
          <Link
            href="/onboarding"
            className="lift mt-7 inline-block rounded-full bg-yellow px-6 py-3 text-[15px] font-semibold text-white"
          >
            Or start onboarding now
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="rounded-[24px] bg-sheet p-5 text-ink sm:p-6">
          {submitted ? (
            <div className="pop py-6 text-center">
              <p className="text-[26px] font-bold tracking-[-0.02em]">
                {"Thanks, "}
                {form.name.split(" ")[0]}.
              </p>
              <p className="mt-2 text-[15px] text-ink-2">
                {"We’ll email "}
                {form.email}
                {" within one business day to set a time."}
              </p>
              <Link
                href="/onboarding"
                className="lift mt-5 inline-block rounded-full bg-yellow px-5 py-2.5 text-[15px] font-semibold text-white"
              >
                Start onboarding meanwhile
              </Link>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="d-name" required>
                  Your name
                </Label>
                <input id="d-name" className="field mt-1.5" value={form.name} onChange={updateField("name")} />
              </div>
              <div>
                <Label htmlFor="d-co" required>
                  Company
                </Label>
                <input id="d-co" className="field mt-1.5" value={form.company} onChange={updateField("company")} />
              </div>
              <div>
                <Label htmlFor="d-em" required>
                  Work email
                </Label>
                <input
                  id="d-em"
                  type="email"
                  className="field mt-1.5"
                  value={form.email}
                  onChange={updateField("email")}
                />
              </div>
              <div>
                <Label htmlFor="d-st">How many stations?</Label>
                <select id="d-st" className="field mt-1.5" value={form.stations} onChange={updateField("stations")}>
                  <option value="">Choose</option>
                  {stationCountOptions.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </div>
              {error && <p className="pop text-[13.5px] font-medium text-err sm:col-span-2">{error}</p>}
              <Btn type="submit" className="sm:col-span-2">
                Request a demo
              </Btn>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
