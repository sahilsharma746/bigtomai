import { Btn } from "@/components/ui";

// Bottom row of each step: a note on the left, the next button on the right.
export default function StepFooter({ onNext, disabled, note, nextLabel = "Continue" }) {
  return (
    <div className="mt-7 flex flex-col-reverse items-stretch gap-3 border-t border-rule pt-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-[13.5px] text-ink-2">{note}</p>
      <Btn type="button" onClick={onNext} disabled={disabled}>
        {nextLabel}
      </Btn>
    </div>
  );
}
