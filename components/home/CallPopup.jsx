"use client";

const KEYPAD_KEYS = "123456789*0#".split("");

// mm:ss for the live call timer.
const formatCallTime = (secs) =>
  `${String(Math.floor(secs / 60)).padStart(2, "0")}:${String(secs % 60).padStart(2, "0")}`;

// Fake call widget (bottom right). State and the ringing/timer effect live in AnswerBlocksDemo.
export default function CallPopup({ call, setCall }) {
  return (
    <div className="pop fixed bottom-4 right-4 z-40 w-[290px] rounded-[22px] bg-panel p-4 text-[var(--panel-text)] shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
      <p className="eyebrow" style={{ color: "rgba(246,244,240,.55)" }}>
        {call.stage === "ringing" ? "Ringing your phone first…" : "Connected"}
      </p>
      <p className="mt-1.5 text-[17px] font-bold">{call.name}</p>
      <p className="mono text-[12px] text-white/60">
        {call.phone}
        {" · "}
        {call.stage === "live" ? formatCallTime(call.secs) : "dialling"}
      </p>

      {call.pad && (
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {KEYPAD_KEYS.map((key) => (
            <button
              type="button"
              onClick={() => setCall({ ...call, keys: (call.keys + key).slice(-12) })}
              className="mono rounded-[10px] bg-white/10 py-1.5 text-[14px] hover:bg-white/15"
              key={key}
            >
              {key}
            </button>
          ))}
          <p className="mono col-span-3 h-5 text-center text-[12px] text-white/60">{call.keys}</p>
        </div>
      )}

      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => setCall({ ...call, muted: !call.muted })}
          className="flex-1 rounded-full bg-white/10 py-2 text-[12.5px] font-semibold"
        >
          {call.muted ? "Unmute" : "Mute"}
        </button>
        <button
          type="button"
          onClick={() => setCall({ ...call, pad: !call.pad })}
          className="flex-1 rounded-full bg-white/10 py-2 text-[12.5px] font-semibold"
        >
          Keypad
        </button>
        <button
          type="button"
          onClick={() => setCall(null)}
          className="flex-1 rounded-full bg-[#d23f2e] py-2 text-[12.5px] font-semibold"
        >
          Hang up
        </button>
      </div>
      <p className="mt-2 text-[11px] text-white/45">Demo. No real call is placed.</p>
    </div>
  );
}
