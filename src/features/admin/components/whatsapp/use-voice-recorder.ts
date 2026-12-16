"use client";

import * as React from "react";
import { toast } from "sonner";

/** Record a voice note from the microphone and hand the finished file to `onFile`. */
export function useVoiceRecorder(onFile: (file: File) => void) {
  const [recording, setRecording] = React.useState(false);
  const [recSecs, setRecSecs] = React.useState(0);
  const recRef = React.useRef<{ rec: MediaRecorder; chunks: Blob[]; stream: MediaStream } | null>(null);
  React.useEffect(() => {
    if (!recording) return;
    const id = window.setInterval(() => setRecSecs((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [recording]);

  const startRec = async () => {
    if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) { toast.error("Recording not supported in this browser"); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = ["audio/ogg;codecs=opus", "audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find((t) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(t)) || "";
      const rec = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
      const chunks: Blob[] = [];
      rec.ondataavailable = (ev) => { if (ev.data.size) chunks.push(ev.data); };
      rec.start();
      recRef.current = { rec, chunks, stream };
      setRecSecs(0); setRecording(true);
    } catch { toast.error("Microphone permission denied"); }
  };
  const stopRec = (send: boolean) => {
    const m = recRef.current;
    setRecording(false);
    if (!m) return;
    m.rec.onstop = () => {
      m.stream.getTracks().forEach((t) => t.stop());
      const mt = m.rec.mimeType || "audio/webm";
      if (send && m.chunks.length) {
        const blob = new Blob(m.chunks, { type: mt });
        const ext = mt.includes("ogg") ? "ogg" : mt.includes("mp4") ? "m4a" : "webm";
        onFile(new File([blob], `voice-${Date.now()}.${ext}`, { type: mt }));
      }
      recRef.current = null;
    };
    m.rec.stop();
  };

  return { recording, recSecs, startRec, stopRec };
}
