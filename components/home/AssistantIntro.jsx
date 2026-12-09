import TomAvatar from "@/components/avatar/TomAvatar";
import VoiceCommand from "./VoiceCommand";
import { introAudio, introLines, scheduleCallUrl } from "./content";

// Top of the page: talking assistant, security line, two buttons.
export default function AssistantIntro() {
  return (
    <div className="mx-auto max-w-[1040px]">
      <h1 className="sr-only">BigTom, your AI-enabled business assistant</h1>
      <TomAvatar lines={introLines} audio={introAudio} />

      <p className="mx-auto mt-8 max-w-[760px] text-center text-[clamp(20px,2.4vw,28px)] font-bold leading-[1.3] tracking-[-0.01em] text-ink">
        Your <span className="teal-text">data security</span> is our <span className="teal-text">top priority</span>. Neither
        we nor anyone else sees your data, <span className="teal-text">except you.</span>
      </p>

      <div className="mx-auto mt-5 flex w-full max-w-[260px] flex-col gap-2.5 [&>*]:text-center">
        {/* Same as the original site's "Book a demo": jumps to the demo request form. */}
        <a
          href="#demo"
          className="lift rounded-full bg-yellow px-7 py-4 text-[16px] font-semibold text-white shadow-[0_14px_34px_rgba(13,148,136,0.35)]"
        >
          Check a Demo
        </a>
        <a
          href={scheduleCallUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="lift rounded-full border-[1.5px] border-rule-2 bg-field px-7 py-4 text-[16px] font-semibold"
        >
          Schedule a Call
        </a>
      </div>
      <VoiceCommand scheduleCallUrl={scheduleCallUrl} />
    </div>
  );
}
