// Free, on-device speech-to-text for browsers without a working built-in speech service
// (Brave, Firefox, Arc, Opera...). Records the mic, then runs Whisper tiny.en in the browser
// with transformers.js. The library (~0.6 MB) and model (~41 MB, cached by the browser)
// only download the first time someone uses it.

const TRANSFORMERS_URL = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2/dist/transformers.min.js";
const MODEL = "onnx-community/whisper-tiny.en";
const SAMPLE_RATE = 16000; // what Whisper expects

let transcriber; // shared promise, so the model loads once per page

// Loads the model; onProgress gets 0–100 while files download.
export function loadTranscriber(onProgress) {
  transcriber ??= (async () => {
    const { pipeline } = await import(/* webpackIgnore: true */ /* turbopackIgnore: true */ TRANSFORMERS_URL);
    const files = {};
    return pipeline("automatic-speech-recognition", MODEL, {
      dtype: "q8",
      device: "wasm",
      progress_callback: (p) => {
        if (p.status !== "progress" || !p.total) return;
        files[p.file] = [p.loaded, p.total];
        const [done, all] = Object.values(files).reduce(([d, a], [l, t]) => [d + l, a + t], [0, 0]);
        onProgress?.(Math.round((done / all) * 100));
      },
    });
  })().catch((err) => {
    transcriber = undefined; // allow a retry
    throw err;
  });
  return transcriber;
}

// Records until ~1.2 s of quiet after speech, or `maxMs`. Returns { audio, heardSpeech, stop }:
// `audio` resolves to 16 kHz mono samples; `stop()` ends the recording early.
export async function recordSpeech({ maxMs = 7000, quietMs = 1200 } = {}) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const ctx = new AudioContext();
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 1024;
  ctx.createMediaStreamSource(stream).connect(analyser);

  const recorder = new MediaRecorder(stream);
  const chunks = [];
  recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);

  let heardSpeech = false;
  const samples = new Float32Array(analyser.fftSize);
  const started = performance.now();
  let lastLoud = started;

  const finished = new Promise((resolve) => {
    recorder.onstop = resolve;
  });
  const stop = () => recorder.state === "recording" && recorder.stop();

  const watch = setInterval(() => {
    analyser.getFloatTimeDomainData(samples);
    let sum = 0;
    for (const s of samples) sum += s * s;
    const now = performance.now();
    if (Math.sqrt(sum / samples.length) > 0.02) {
      heardSpeech = true;
      lastLoud = now;
    }
    if ((heardSpeech && now - lastLoud > quietMs) || now - started > maxMs) stop();
  }, 100);

  recorder.start();

  const audio = finished.then(async () => {
    clearInterval(watch);
    stream.getTracks().forEach((t) => t.stop());
    let decoded;
    try {
      decoded = await ctx.decodeAudioData(await new Blob(chunks).arrayBuffer());
    } catch {
      return new Float32Array(0); // nothing usable was recorded
    } finally {
      ctx.close();
    }
    // Resample to 16 kHz mono.
    const offline = new OfflineAudioContext(1, Math.ceil(decoded.duration * SAMPLE_RATE), SAMPLE_RATE);
    const src = offline.createBufferSource();
    src.buffer = decoded;
    src.connect(offline.destination);
    src.start();
    return (await offline.startRendering()).getChannelData(0);
  });

  return { audio, stop, heardSpeech: () => heardSpeech };
}
