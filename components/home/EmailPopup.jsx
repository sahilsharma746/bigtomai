"use client";

import { Btn } from "@/components/ui";

// Fake "send statement" email preview (bottom right). State lives in AnswerBlocksDemo.
export default function EmailPopup({ email, setEmail }) {
  const { name, email: address, sent } = email;
  const close = () => setEmail(null);

  return (
    <div className="pop fixed inset-x-3 bottom-4 z-40 mx-auto max-w-[460px] rounded-[22px] border border-rule bg-sheet p-5 shadow-[0_24px_60px_rgba(var(--shadow),0.3)] sm:inset-x-auto sm:right-4">
      {sent ? (
        <div className="text-center">
          <p className="text-[18px] font-bold">
            {"Sent to "}
            {name}
          </p>
          <p className="mt-1 text-[13px] text-ink-2">Demo. Nothing actually left the building.</p>
          <Btn kind="ghost" className="mt-3" onClick={close}>
            Close
          </Btn>
        </div>
      ) : (
        <>
          <p className="eyebrow">BigTom asks before sending</p>
          <p className="mt-2 text-[13px] text-ink-2">
            {"To "}
            <b className="text-ink">{address}</b>
          </p>
          <p className="text-[13px] text-ink-2">
            {"Subject "}
            <b className="text-ink">
              {"Statement of account · "}
              {name}
            </b>
          </p>
          <p className="mt-3 rounded-[14px] bg-canopy p-3 text-[13.5px] leading-relaxed">
            Hi, please find your current statement attached. Could you let us know when we can expect payment on the
            older invoices? Thank you.
          </p>
          <span className="mono mt-2 inline-block rounded-[10px] border border-rule bg-field px-2.5 py-1 text-[12px]">
            statement-{name.split(" ")[0].toLowerCase()}.pdf
          </span>
          <div className="mt-4 flex gap-2">
            <Btn onClick={() => setEmail({ ...email, sent: true })}>Send</Btn>
            <Btn kind="ghost" onClick={close}>
              Cancel
            </Btn>
          </div>
        </>
      )}
    </div>
  );
}
