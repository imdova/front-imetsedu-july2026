"use client";

import * as React from "react";

import { clock, type Job } from "../../jobs.config";

export interface Voice {
  blob: Blob;
  /** 0 when the length of an uploaded file could not be read here. */
  seconds: number;
  source: "recording" | "upload";
  fileName: string;
}

type Status = "idle" | "asking" | "recording";
type Problem = keyof Job["apply"]["english"]["errors"];

const BARS = 30;
const QUIET = 6;
/** In order of preference: webm/opus where it exists, mp4/aac on iOS Safari. */
const TYPES = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4;codecs=mp4a.40.2", "audio/mp4", "audio/ogg;codecs=opus"];

function extensionFor(type: string): string {
  if (type.includes("mp4")) return "m4a";
  if (type.includes("ogg")) return "ogg";
  return "webm";
}

async function durationOf(file: File): Promise<number | null> {
  try {
    const context = new AudioContext();
    try {
      return (await context.decodeAudioData(await file.arrayBuffer())).duration;
    } finally {
      void context.close();
    }
  } catch {
    return null;
  }
}

export function VoiceRecorder({
  job,
  value,
  onChange,
}: {
  job: Job;
  value: Voice | null;
  onChange: (voice: Voice | null) => void;
}) {
  const copy = job.apply.english;
  const { minSeconds, maxSeconds, maxBytes } = job.voice;
  const [status, setStatus] = React.useState<Status>("idle");
  const [problem, setProblem] = React.useState<Problem | null>(null);
  const [elapsed, setElapsed] = React.useState(0);
  const [levels, setLevels] = React.useState<number[]>(() => Array(BARS).fill(QUIET));
  const player = React.useRef<HTMLAudioElement>(null);

  const recorder = React.useRef<MediaRecorder | null>(null);
  const cleanup = React.useRef<() => void>(() => undefined);
  /** Set when the component goes away, so a late stop saves nothing. */
  const gone = React.useRef(false);

  // Points the player at the recording for as long as both exist.
  React.useEffect(() => {
    if (!value || !player.current) return;
    const url = URL.createObjectURL(value.blob);
    player.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [value, status]);

  React.useEffect(() => {
    gone.current = false;
    return () => {
      gone.current = true;
      if (recorder.current?.state === "recording") recorder.current.stop();
      cleanup.current();
    };
  }, []);

  async function start() {
    if (status !== "idle") return;
    setProblem(null);
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      return setProblem("unsupported");
    }
    setStatus("asking");
    let stream: MediaStream;
    try {
      // The only place the microphone is asked for.
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (error) {
      setStatus("idle");
      const name = (error as DOMException).name;
      return setProblem(name === "NotAllowedError" || name === "SecurityError" ? "denied" : "failed");
    }
    const release = () => stream.getTracks().forEach((track) => track.stop());
    if (gone.current) return release();

    let timer: number | undefined;
    let context: AudioContext | undefined;
    cleanup.current = () => {
      window.clearInterval(timer);
      release();
      if (context && context.state !== "closed") void context.close();
      setLevels(Array(BARS).fill(QUIET));
    };

    try {
      const mimeType = TYPES.find((t) => MediaRecorder.isTypeSupported(t));
      const rec = new MediaRecorder(stream, { ...(mimeType ? { mimeType } : {}), audioBitsPerSecond: 64_000 });
      recorder.current = rec;
      const chunks: Blob[] = [];
      let startedAt = 0;
      rec.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      rec.onstop = () => {
        const seconds = Math.min(maxSeconds, (performance.now() - startedAt) / 1000);
        cleanup.current();
        if (gone.current) return;
        setStatus("idle");
        const type = rec.mimeType || mimeType || "audio/webm";
        const blob = new Blob(chunks, { type });
        if (!blob.size) return setProblem("failed");
        if (seconds < minSeconds) {
          setElapsed(0);
          return setProblem("too_short");
        }
        if (blob.size > maxBytes) return setProblem("too_large");
        setElapsed(seconds);
        onChange({ blob, seconds: Math.floor(seconds), source: "recording", fileName: `voice.${extensionFor(type)}` });
      };

      // The moving bars are decoration; recording works without them.
      let analyser: AnalyserNode | undefined;
      try {
        context = new AudioContext();
        analyser = context.createAnalyser();
        analyser.fftSize = 128;
        context.createMediaStreamSource(stream).connect(analyser);
      } catch {
        analyser = undefined;
      }

      onChange(null);
      setElapsed(0);
      rec.start(1000);
      startedAt = performance.now();
      setStatus("recording");
      const data = new Uint8Array(analyser?.frequencyBinCount ?? 0);
      timer = window.setInterval(() => {
        const seconds = (performance.now() - startedAt) / 1000;
        setElapsed(Math.min(seconds, maxSeconds));
        if (analyser) {
          analyser.getByteFrequencyData(data);
          setLevels(Array.from({ length: BARS }, (_, i) => QUIET + Math.round((data[i + 1] / 255) * 40)));
        }
        if (seconds >= maxSeconds && rec.state === "recording") rec.stop();
      }, 120);
    } catch {
      cleanup.current();
      setStatus("idle");
      setProblem("failed");
    }
  }

  function stop() {
    if (recorder.current?.state === "recording") recorder.current.stop();
  }

  async function pick(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setProblem(null);
    if (file.size > maxBytes) return setProblem("too_large");
    const seconds = await durationOf(file);
    if (gone.current) return;
    if (seconds !== null && seconds < minSeconds - 0.5) return setProblem("too_short");
    if (seconds !== null && seconds > maxSeconds + 5) return setProblem("too_long");
    setElapsed(seconds ?? 0);
    onChange({ blob: file, seconds: Math.floor(seconds ?? 0), source: "upload", fileName: file.name });
  }

  const message = problem
    ? copy.errors[problem]
    : status === "asking"
      ? copy.asking
      : status === "recording"
        ? copy.recording
        : value
          ? copy.ready
          : copy.permissionNote;

  return (
    <div className="mt-7 rounded-[18px] bg-[#051A4A] p-[clamp(20px,3.4vw,36px)] text-white">
      <p
        lang="en"
        dir="ltr"
        className="m-0 text-left font-(family-name:--font-jobs-en) text-[clamp(20px,2.4vw,26px)] leading-normal font-bold"
      >
        {copy.question}
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-[18px]">
        <button
          type="button"
          onClick={status === "recording" ? stop : start}
          disabled={status === "asking"}
          className="box-border inline-flex min-h-14 cursor-pointer items-center justify-center rounded-full bg-[#F4C430] px-8 py-2 text-[18px] leading-[normal] font-bold text-[#051A4A] outline-offset-4 outline-white disabled:cursor-wait disabled:opacity-70"
        >
          {status === "recording" ? copy.stop : value ? copy.again : copy.start}
        </button>
        <div aria-hidden="true" className="flex h-12 min-w-0 flex-[1_1_140px] items-center gap-1 overflow-hidden">
          {levels.map((height, i) => (
            <span
              key={i}
              className="max-w-[5px] flex-[1_1_3px] rounded-[3px] bg-[#5E78B3]"
              style={{ height }}
            />
          ))}
        </div>
        <span role="timer" dir="ltr" className="font-(family-name:--font-jobs-en) text-[18px] font-bold">
          {clock(status === "recording" ? elapsed : (value?.seconds ?? 0))} / {clock(maxSeconds)}
        </span>
      </div>
      {value && status === "idle" && (
        <audio ref={player} controls className="mt-4 w-full" data-testid="voice-playback" />
      )}
      <p aria-live="polite" className={`m-0 mt-4 text-[16px] ${problem ? "text-[#F4C430]" : "text-[#D3DDF3]"}`}>
        <bdi>{message}</bdi>
      </p>
      {value?.source === "upload" && (
        <p dir="auto" className="m-0 mt-1 text-[15px] break-all text-[#D3DDF3]">
          {value.fileName}
        </p>
      )}
      <label className="relative mt-1 inline-flex min-h-11 cursor-pointer items-center text-[16px] font-semibold underline underline-offset-[5px] has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-white">
        <input
          type="file"
          accept="audio/*,.m4a,.mp3,.wav,.ogg,.webm,.aac"
          className="absolute h-px w-px overflow-hidden opacity-0"
          disabled={status !== "idle"}
          onChange={pick}
        />
        <span>{copy.upload}</span>
      </label>
    </div>
  );
}
