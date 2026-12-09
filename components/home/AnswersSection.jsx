import AnswerBlocksDemo from "./AnswerBlocksDemo";
import SectionHeading from "./SectionHeading";

// "Ask your books": the interactive answer blocks demo.
export default function AnswersSection() {
  return (
    <section id="answers" className="mx-auto max-w-[1240px] px-4 pt-24 sm:px-6">
      <SectionHeading
        eyebrow="Ask your books"
        title={
          <>
            {"Answers you can check, "}
            <span className="text-yellow">and act on.</span>
          </>
        }
        sub="Every answer shows its working: the figures, the table they came from, the assumptions it made and when the data was synced. Try the call and email buttons."
      />
      <div className="mt-9">
        <AnswerBlocksDemo />
      </div>
    </section>
  );
}
