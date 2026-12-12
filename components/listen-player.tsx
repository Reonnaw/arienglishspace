"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

// Uses the browser's built-in text-to-speech, so lessons need no audio files.
// Voices differ per device; we rank the English ones so the most natural sounding is the default.

const KEY = "ari-voice";
const NONE: SpeechSynthesisVoice[] = [];
let voices = NONE;

const quality = (v: SpeechSynthesisVoice) =>
  (/natural|neural|online|premium|enhanced/i.test(v.name) ? 4 : 0) +
  (/google/i.test(v.name) ? 3 : 0) +
  (/aria|jenny|guy|ava|samantha|allison|libby|sonia/i.test(v.name) ? 2 : 0) +
  (v.lang === "en-US" || v.lang === "en-GB" ? 1 : 0);

function subscribe(onChange: () => void) {
  const synth = typeof window !== "undefined" ? window.speechSynthesis : undefined;
  if (!synth) return () => {};
  const update = () => {
    voices = synth
      .getVoices()
      .filter((v) => v.lang.startsWith("en"))
      .sort((a, b) => quality(b) - quality(a));
    onChange();
  };
  update();
  synth.addEventListener("voiceschanged", update);
  return () => synth.removeEventListener("voiceschanged", update);
}

const shortName = (v: SpeechSynthesisVoice) =>
  `${v.name.replace(/^(Microsoft|Google)\s+/, "").replace(/\s*-\s*English.*$/, "")} (${v.lang})`;

export default function ListenPlayer({ script, transcript = true }: { script: string; transcript?: boolean }) {
  const list = useSyncExternalStore(subscribe, () => voices, () => NONE);
  const [picked, setPicked] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  // list is empty during SSR and hydration, so localStorage is only read in the browser.
  const name = picked ?? (list.length ? localStorage.getItem(KEY) : null);
  const voice = list.find((v) => v.name === name) ?? list[0];

  function play(rate: number) {
    if (!("speechSynthesis" in window)) return setSupported(false);
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(script);
    if (voice) u.voice = voice;
    u.lang = voice?.lang ?? "en-US";
    u.rate = rate;
    u.onend = u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(u);
  }

  function stop() {
    window.speechSynthesis.cancel();
    setSpeaking(false);
  }

  function choose(value: string) {
    setPicked(value);
    localStorage.setItem(KEY, value);
    stop();
  }

  const btn =
    "retro-3d inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-primary px-5 py-2 text-sm font-bold";

  return (
    <div>
      {supported ? (
        <div className="flex flex-wrap items-center gap-3">
          <button onClick={() => play(0.95)} className={`${btn} bg-primary text-white`}>
            ▶ Play
          </button>
          <button onClick={() => play(0.7)} className={`${btn} bg-accent-yellow text-text-dark`}>
            🐢 Play slowly
          </button>
          {speaking && (
            <button onClick={stop} className={`${btn} bg-white text-primary`}>
              ■ Stop
            </button>
          )}
          {list.length > 1 && (
            <label className="flex items-center gap-2 text-xs font-bold text-text-dark/60">
              Voice
              <select
                value={voice?.name}
                onChange={(e) => choose(e.target.value)}
                className="max-w-52 cursor-pointer truncate rounded-full border-2 border-primary/30 bg-white px-3 py-1.5 text-xs font-semibold text-text-dark outline-none focus:border-primary"
              >
                {list.map((v) => (
                  <option key={v.voiceURI} value={v.name}>
                    {shortName(v)}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      ) : (
        <p className="text-sm text-text-dark/60">Your browser can&apos;t play audio here. Read the transcript instead.</p>
      )}
      {transcript && (
        <details className="mt-4">
          <summary className="cursor-pointer text-sm font-bold text-primary">
            Show transcript <span className="font-normal text-text-dark/50">(try listening first!)</span>
          </summary>
          <p className="mt-2 rounded-xl bg-bg-offwhite p-4 text-sm leading-relaxed text-text-dark/75">{script}</p>
        </details>
      )}
    </div>
  );
}
