"use client";

import * as React from "react";

import * as recorded from "@/lib/dal/recorded";

const SEND_EVERY_MS = 15_000;
const VDO_API = "https://player.vdocipher.com/v2/api.js";

/** The part of VdoCipher's player API used here (player.video mirrors a <video>). */
interface VdoVideo {
  currentTime: number;
  duration: number;
  addEventListener: (name: string, handler: () => void) => void;
}
declare global {
  interface Window {
    VdoPlayer?: { getInstance: (frame: HTMLIFrameElement) => { video: VdoVideo } };
  }
}

let vdoScript: Promise<void> | null = null;
function loadVdoApi(): Promise<void> {
  vdoScript ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = VDO_API;
    script.onload = () => resolve();
    script.onerror = () => { vdoScript = null; script.remove(); reject(new Error("player api")); };
    document.head.appendChild(script);
  });
  return vdoScript;
}

/**
 * Records which seconds were actually played, so skipping to the end does not
 * count. The server merges them and decides what "complete" means.
 */
function useWatchTracker(lessonId: string, enabled: boolean, onCompleted: () => void) {
  const state = React.useRef({
    segments: [] as { from: number; to: number }[],
    current: null as { from: number; to: number } | null,
    position: 0,
    duration: 0,
    completed: false,
  });
  const completedRef = React.useRef(onCompleted);
  React.useEffect(() => { completedRef.current = onCompleted; });

  const flush = React.useCallback(() => {
    const s = state.current;
    if (!enabled) return;
    const watched = [...s.segments, ...(s.current ? [s.current] : [])].filter((i) => i.to > i.from);
    if (!watched.length) return;
    s.segments = [];
    if (s.current) s.current = { from: s.current.to, to: s.current.to };
    void recorded
      .saveProgress(lessonId, {
        watched,
        position: Math.floor(s.position),
        ...(s.duration >= 1 ? { duration: Math.floor(s.duration) } : {}),
      })
      .then((r) => {
        if (!r.ok) {
          s.segments.push(...watched.slice(0, 200));
        } else if (r.data.completed && !s.completed) {
          s.completed = true;
          completedRef.current();
        }
      });
  }, [lessonId, enabled]);

  const tick = React.useCallback((time: number, length: number) => {
    const s = state.current;
    if (!Number.isFinite(time)) return;
    if (Number.isFinite(length) && length > 0) s.duration = length;
    s.position = time;
    // Normal playback moves forward a little at a time; anything else is a seek.
    if (s.current && time >= s.current.to && time - s.current.to <= 3) {
      s.current.to = time;
    } else {
      if (s.current && s.current.to > s.current.from) s.segments.push(s.current);
      s.current = { from: time, to: time };
    }
  }, []);

  React.useEffect(() => {
    const timer = window.setInterval(flush, SEND_EVERY_MS);
    const hidden = () => { if (document.visibilityState === "hidden") flush(); };
    document.addEventListener("visibilitychange", hidden);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", hidden);
      flush();
    };
  }, [flush]);

  return { tick, flush };
}

interface Props {
  lessonId: string;
  title: string;
  playback: Extract<recorded.Playback, { type: "file" | "vdocipher" }>;
  /** Seconds to resume from. */
  startAt: number;
  track: boolean;
  onCompleted: () => void;
}

export function LessonPlayer({ lessonId, title, playback, startAt, track, onCompleted }: Props) {
  const { tick, flush } = useWatchTracker(lessonId, track, onCompleted);
  const frame = React.useRef<HTMLIFrameElement>(null);
  const start = React.useRef(startAt);
  const resume = (length: number) => (start.current > 5 && start.current < length - 10 ? start.current : null);

  const otp = playback.type === "vdocipher" ? playback.otp : "";

  const attach = React.useCallback(() => {
    if (!frame.current) return;
    const element = frame.current;
    void loadVdoApi()
      .then(() => {
        const video = window.VdoPlayer?.getInstance(element).video;
        if (!video) return;
        let resumed = false;
        video.addEventListener("timeupdate", () => {
          if (!resumed && video.duration > 0) {
            resumed = true;
            const at = resume(video.duration);
            // Best effort: seeking is not part of VdoCipher's documented API.
            if (at !== null) {
              try { video.currentTime = at; return; } catch { /* start from the beginning */ }
            }
          }
          tick(video.currentTime, video.duration);
        });
        video.addEventListener("pause", flush);
        video.addEventListener("ended", flush);
      })
      // The video still plays; only progress is not recorded.
      .catch(() => undefined);
  }, [tick, flush]);

  if (playback.type === "file") {
    return (
      <video
        key={playback.url}
        src={playback.url}
        controls
        playsInline
        preload="metadata"
        controlsList="nodownload"
        onContextMenu={(e) => e.preventDefault()}
        onLoadedMetadata={(e) => {
          const at = resume(e.currentTarget.duration);
          if (at !== null) e.currentTarget.currentTime = at;
        }}
        onTimeUpdate={(e) => { if (!e.currentTarget.seeking) tick(e.currentTarget.currentTime, e.currentTarget.duration); }}
        onPause={flush}
        onEnded={flush}
        className="aspect-video w-full bg-black"
      />
    );
  }

  return (
    <iframe
      ref={frame}
      title={title}
      src={`https://player.vdocipher.com/v2/?otp=${encodeURIComponent(otp)}&playbackInfo=${encodeURIComponent(playback.playbackInfo)}`}
      onLoad={attach}
      className="aspect-video w-full border-0 bg-black"
      // encrypted-media is required or the DRM handshake never starts.
      allow="encrypted-media; fullscreen"
      allowFullScreen
    />
  );
}
