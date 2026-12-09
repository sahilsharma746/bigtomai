import SectionHeading from "./SectionHeading";
import { cardClass } from "./styles";
import { questionCategories } from "./content";

// "What you can ask": grid of question categories with an example each.
export default function WhatYouCanAsk() {
  return (
    <section className="mx-auto max-w-[1240px] px-4 pt-24 sm:px-6">
      <SectionHeading
        eyebrow="What you can ask"
        title="Your whole book, in plain English."
        sub="BigTom’s semantic layer covers customers, vendors, items, invoices, bills, payments, deposits, the general ledger, monthly P&L, balances, inventory, budgets and targets."
      />
      <div className="stagger mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {questionCategories.map(({ category, example }) => (
          <div className={`lift ${cardClass} p-5`} key={category}>
            <p className="text-[15.5px] font-bold">{category}</p>
            <p className="mt-2 text-[13.5px] leading-snug text-ink-2">“{example}”</p>
          </div>
        ))}
      </div>
    </section>
  );
}
