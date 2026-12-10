"use client";

import { useEffect, useRef, useState } from "react";

// Spoken phrases that trigger each button.
const WANTS_DEMO = /\b(demo|demonstration)\b/;
const WANTS_CALL = /\b(call|schedule|book|booking|meeting|appointment)\b|\btalk to (someone|a person|sales|you)\b/;

const HINT = 'Say "check the demo" or "schedule a call"';

// "Talk to me" mic button: listens once and does what Check a Demo / Schedule a Call do.
// Uses the browser's own speech recognition (Chrome, Edge, Safari); hidden where it isn't available.
// Browsers only listen after a click and the visitor allowing the microphone.
export default function VoiceCommand({ scheduleCallUrl }) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [status, setStatus] = useState(HINT);
  const [callLink, setCallLink] = useState(false); // shown when the browser blocks the new tab
  const recognizer = useRef(null);

  useEffect(() => {
    setSupported(Boolean(window.SpeechRecognition || window.webkitSpeechRecognition));
    return () => recognizer.current?.abort();
  }, []);

  function act(heard) {
    const said = heard.toLowerCase();
    if (WANTS_DEMO.test(said)) {
      setStatus(`"${heard}". Taking you to the demo.`);
      document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", "#demo");
    } else if (WANTS_CALL.test(said)) {
      // Opening a tab outside a click can be blocked; then offer a link instead of leaving the page.
      // (No "noopener" flag: with it, window.open always returns null even when the tab opened.)
      const tab = window.open(scheduleCallUrl, "_blank");
      if (tab) {
        tab.opener = null;
        setStatus(`"${heard}". Opening the calendar.`);
      } else {
        setStatus(`"${heard}". Your browser blocked the new tab.`);
        setCallLink(true);
      }
    } else {
      setStatus(`I heard "${heard}". ${HINT}.`);
    }
  }

  function listen() {
    if (listening) return recognizer.current?.stop();
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new Recognition();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    // Act on the first result only: some browsers report the phrase twice, which opened two tabs.
    let handled = false;
    rec.onresult = (e) => {
      if (handled) return;
      handled = true;
      rec.abort();
      act(e.results[0][0].transcript.trim());
    };
    rec.onerror = (e) => {
      if (e.error === "aborted") return; // stopped on purpose
      setStatus(
        e.error === "not-allowed" || e.error === "service-not-allowed"
          ? "Microphone is blocked. Allow it in your browser to use voice."
          : e.error === "no-speech"
            ? `I didn't hear anything. ${HINT}.`
            : e.error === "audio-capture"
              ? "No microphone found. Check that one is connected and not in use."
              : e.error === "network"
                ? "This browser can't reach its speech service (Brave and some others block it). Try Chrome, Edge or Safari, or use the buttons above."
                : `Voice isn't working right now (${e.error}). Use the buttons above.`,
      );
    };
    rec.onend = () => {
      setListening(false);
      setStatus((s) => (s === "Listening…" ? HINT : s)); // ended without hearing or an error
    };
    recognizer.current = rec;
    setCallLink(false);
    setStatus("Listening…");
    setListening(true);
    rec.start();
  }

  if (!supported) return null;

  return (
    <div className="mt-3 flex flex-col items-center gap-1.5 text-center">
      <button
        type="button"
        onClick={listen}
        aria-pressed={listening}
        className={`lift mono inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] ${
          listening ? "border-yellow bg-yellow text-white" : "border-rule-2 bg-field text-ink"
        }`}
      >
        <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden>
          <rect x="3.5" y="0.8" width="5" height="8" rx="2.5" fill="currentColor" />
          <path d="M1.2 6.4a4.8 4.8 0 0 0 9.6 0M6 11.2V13" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        {listening ? "Listening… tap to stop" : "Talk to me"}
      </button>
      <p className="text-[12.5px] text-faded" aria-live="polite">
        {status}
        {callLink && (
          <>
            {" "}
            <a href={scheduleCallUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-yellow underline">
              Open the calendar
            </a>
          </>
        )}
      </p>
    </div>
  );
}
