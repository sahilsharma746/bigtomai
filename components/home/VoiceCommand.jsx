"use client";

import { useEffect, useRef, useState } from "react";
import { loadTranscriber, recordSpeech } from "./localSpeech";

// Spoken phrases that trigger each button.
const WANTS_DEMO = /\b(demo|demonstration)\b/;
const WANTS_CALL = /\b(call|schedule|book|booking|meeting|appointment)\b|\btalk to (someone|a person|sales|you)\b/;

const HINT = 'Say "check the demo" or "schedule a call"';

// Built-in speech errors that mean "this browser has no working speech service": switch to the local model.
const NATIVE_UNAVAILABLE = new Set(["network", "service-not-allowed", "language-not-supported"]);

const MIC_BLOCKED = "Microphone is blocked. Allow it in your browser to use voice.";
const NO_MIC = "No microphone found. Check that one is connected and not in use.";

// "Talk to me" mic button: listens once and does what Check a Demo / Schedule a Call do.
// Uses the browser's own speech recognition where it works (Chrome, Edge, Safari: instant), and
// otherwise a free Whisper model that runs in the browser (Brave, Firefox, Arc...: see localSpeech.js).
// Browsers only listen after a click and the visitor allowing the microphone.
export default function VoiceCommand({ scheduleCallUrl }) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [busy, setBusy] = useState(false); // loading the model or turning speech into text
  const [status, setStatus] = useState(HINT);
  const [callLink, setCallLink] = useState(false); // shown when the browser blocks the new tab
  const recognizer = useRef(null);
  const stopRecording = useRef(null);
  const nativeWorks = useRef(false);

  useEffect(() => {
    nativeWorks.current = Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
    setSupported(nativeWorks.current || Boolean(navigator.mediaDevices?.getUserMedia && window.MediaRecorder));
    return () => {
      recognizer.current?.abort();
      stopRecording.current?.();
    };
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
    if (busy) return;
    if (listening) {
      recognizer.current?.stop();
      stopRecording.current?.();
      return;
    }
    setCallLink(false);
    if (nativeWorks.current) listenNative();
    else listenLocal();
  }

  function listenNative() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new Recognition();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.maxAlternatives = 1;
    // Act on the first result only: some browsers report the phrase twice, which opened two tabs.
    let handled = false;
    let fallingBack = false;
    rec.onresult = (e) => {
      if (handled) return;
      handled = true;
      rec.abort();
      act(e.results[0][0].transcript.trim());
    };
    rec.onerror = (e) => {
      if (e.error === "aborted") return; // stopped on purpose
      if (NATIVE_UNAVAILABLE.has(e.error)) {
        nativeWorks.current = false; // e.g. Brave: use the local model from now on
        fallingBack = true;
        return;
      }
      setStatus(
        e.error === "not-allowed"
          ? MIC_BLOCKED
          : e.error === "no-speech"
            ? `I didn't hear anything. ${HINT}.`
            : e.error === "audio-capture"
              ? NO_MIC
              : `Voice isn't working right now (${e.error}). Use the buttons above.`,
      );
    };
    rec.onend = () => {
      setListening(false);
      if (fallingBack) return listenLocal();
      setStatus((s) => (s === "Listening…" ? HINT : s)); // ended without hearing or an error
    };
    recognizer.current = rec;
    setStatus("Listening…");
    setListening(true);
    rec.start();
  }

  async function listenLocal() {
    let progress = 0;
    const model = loadTranscriber((p) => {
      progress = p;
    }); // start downloading while the visitor speaks
    model.catch(() => {}); // handled below

    let recording;
    try {
      recording = await recordSpeech();
    } catch (err) {
      setStatus(err?.name === "NotFoundError" ? NO_MIC : MIC_BLOCKED);
      return;
    }
    stopRecording.current = recording.stop;
    setStatus("Listening…");
    setListening(true);

    let audio;
    try {
      audio = await recording.audio;
    } catch {
      audio = new Float32Array(0);
    } finally {
      stopRecording.current = null;
      setListening(false);
    }
    if (!recording.heardSpeech() || !audio.length) {
      setStatus(`I didn't hear anything. ${HINT}.`);
      return;
    }

    setBusy(true);
    const ticker = setInterval(
      () => setStatus(progress < 100 ? `Loading voice (first time only, ~40 MB)… ${progress}%` : "Understanding…"),
      250,
    );
    try {
      const transcribe = await model;
      setStatus("Understanding…");
      const { text } = await transcribe(audio);
      clearInterval(ticker);
      act(text.trim().replace(/[.!?]+$/, ""));
    } catch {
      clearInterval(ticker);
      setStatus("Couldn't load voice right now. Use the buttons above.");
    } finally {
      setBusy(false);
    }
  }

  if (!supported) return null;

  return (
    <div className="mx-auto mt-3 flex w-full max-w-[540px] flex-col items-center gap-1.5 text-center md:mx-0">
      <button
        type="button"
        onClick={listen}
        disabled={busy}
        aria-pressed={listening}
        className={`lift mono inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] disabled:opacity-60 ${
          listening ? "border-yellow bg-yellow text-white" : "border-rule-2 bg-field text-ink"
        }`}
      >
        <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden>
          <rect x="3.5" y="0.8" width="5" height="8" rx="2.5" fill="currentColor" />
          <path d="M1.2 6.4a4.8 4.8 0 0 0 9.6 0M6 11.2V13" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        {listening ? "Listening… tap to stop" : busy ? "One moment…" : "Talk to me"}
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
