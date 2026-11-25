"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { VoiceMessage } from "@/types/portal";
import {
  Mic,
  Square,
  Play,
  Pause,
  RotateCcw,
  Send,
  Trash2,
  CheckCircle2,
  ShieldCheck,
  FileAudio,
  AlertCircle,
  Volume2,
} from "lucide-react";

interface VoiceMessagesViewProps {
  messages: VoiceMessage[];
  onCreateVoiceMessage: (msg: Omit<VoiceMessage, "id" | "createdAt" | "status">) => Promise<void>;
  onDeleteVoiceMessage?: (id: string) => Promise<void>;
  onTriggerToast: (msg: string) => void;
  clientName: string;
}

export default function VoiceMessagesView({
  messages,
  onCreateVoiceMessage,
  onDeleteVoiceMessage,
  onTriggerToast,
  clientName,
}: VoiceMessagesViewProps) {
  // Recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [micPermissionError, setMicPermissionError] = useState<string | null>(null);
  const [audioLevels, setAudioLevels] = useState<number[]>(new Array(19).fill(8));

  // Form state for recorded note
  const [title, setTitle] = useState("");
  const [areaTag, setAreaTag] = useState("Interactive Staging");
  const [notes, setNotes] = useState("");

  // Playback state
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [currentPlaybackTime, setCurrentPlaybackTime] = useState<number>(0);
  const [totalPlaybackDuration, setTotalPlaybackDuration] = useState<number>(0);

  // Filter state
  const [filter, setFilter] = useState<"all" | "founder" | "client">("all");

  // Refs for Web Audio API & MediaRecorder
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const audioElementRef = useRef<HTMLAudioElement | null>(null);

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  // Real-time Audio Visualizer Loop
  const updateVisualizer = useCallback(() => {
    if (!analyserRef.current || !isRecording) return;

    const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
    analyserRef.current.getByteFrequencyData(dataArray);

    // Sample 19 frequency buckets
    const step = Math.floor(dataArray.length / 19);
    const newLevels = [];
    for (let i = 0; i < 19; i++) {
      const val = dataArray[i * step] || 0;
      // Scale between 8% and 100%
      const normalized = Math.max(8, Math.min(100, Math.round((val / 255) * 100)));
      newLevels.push(normalized);
    }
    setAudioLevels(newLevels);

    animationFrameRef.current = requestAnimationFrame(updateVisualizer);
  }, [isRecording]);

  useEffect(() => {
    if (isRecording) {
      animationFrameRef.current = requestAnimationFrame(updateVisualizer);
    } else {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      setAudioLevels(new Array(19).fill(8));
    }
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [isRecording, updateVisualizer]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (audioContextRef.current && audioContextRef.current.state !== "closed") {
        audioContextRef.current.close().catch(() => {});
      }
    };
  }, []);

  // Detect supported mimeType
  const getSupportedMimeType = (): string => {
    if (typeof MediaRecorder === "undefined") return "";
    const candidateTypes = [
      "audio/webm;codecs=opus",
      "audio/webm",
      "audio/mp4",
      "audio/aac",
      "audio/ogg;codecs=opus",
      "audio/wav",
    ];
    for (const type of candidateTypes) {
      if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(type)) {
        return type;
      }
    }
    return "";
  };

  // Start Voice Recording
  const startRecording = async () => {
    setMicPermissionError(null);

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Audio recording is not supported in this browser environment.");
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });

      streamRef.current = stream;

      // Initialize Web Audio Context for Real-Time Visualizer
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          audioContextRef.current = ctx;
          const source = ctx.createMediaStreamSource(stream);
          const analyser = ctx.createAnalyser();
          analyser.fftSize = 64;
          source.connect(analyser);
          analyserRef.current = analyser;
        }
      } catch (err) {
        console.warn("[WebAudio visualizer fallback]", err);
      }

      // Initialize MediaRecorder
      const mimeType = getSupportedMimeType();
      const options: MediaRecorderOptions = mimeType ? { mimeType } : {};
      const mediaRecorder = new MediaRecorder(stream, options);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          audioChunksRef.current.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const finalMime = mimeType || "audio/webm";
        const blob = new Blob(audioChunksRef.current, { type: finalMime });

        // Convert to Base64 Data URL so audio plays universally across all browsers & persists
        const reader = new FileReader();
        reader.readAsDataURL(blob);
        reader.onloadend = () => {
          const base64Url = reader.result as string;
          setAudioUrl(base64Url);
        };

        // Stop all tracks to release mic hardware
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      };

      // Start recording with 100ms timeslices for smooth data gathering
      try {
        mediaRecorder.start(100);
      } catch {
        mediaRecorder.start();
      }

      setIsRecording(true);
      setRecordingSeconds(0);

      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = setInterval(() => {
        setRecordingSeconds((prev) => {
          if (prev >= 300) {
            // 5 min maximum limit
            stopRecording();
            return 300;
          }
          return prev + 1;
        });
      }, 1000);

      onTriggerToast("Microphone active — recording feedback");
    } catch (err: any) {
      console.error("[Voice Recorder Error]", err);
      if (err.name === "NotAllowedError" || err.name === "PermissionDeniedError") {
        setMicPermissionError(
          "Microphone access was blocked. Please enable microphone permissions in your browser address bar to record."
        );
      } else {
        setMicPermissionError(
          err.message || "Unable to start voice recording. Please verify your microphone connection."
        );
      }
      setIsRecording(false);
    }
  };

  // Stop Voice Recording
  const stopRecording = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      try {
        mediaRecorderRef.current.stop();
      } catch (e) {
        console.warn("[MediaRecorder stop error]", e);
      }
    }

    if (audioContextRef.current && audioContextRef.current.state !== "closed") {
      audioContextRef.current.close().catch(() => {});
    }

    setIsRecording(false);
    onTriggerToast("Voice message recorded — ready for review");
  };

  // Discard & Reset Recording
  const resetRecording = () => {
    if (timerIntervalRef.current) {
      clearInterval(timerIntervalRef.current);
      timerIntervalRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (audioElementRef.current) {
      audioElementRef.current.pause();
      audioElementRef.current.currentTime = 0;
    }
    setIsRecording(false);
    setRecordingSeconds(0);
    setAudioUrl(null);
    setPlayingId(null);
    setTitle("");
    setNotes("");
    setMicPermissionError(null);
  };

  // Dispatch Voice Message
  const handleSendVoiceMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!audioUrl) return;

    setIsSubmitting(true);
    try {
      await onCreateVoiceMessage({
        sender: "client",
        authorName: clientName || "Client Partner",
        title: title.trim() || `Voice Feedback (${formatTime(recordingSeconds || 15)})`,
        durationSeconds: recordingSeconds || 15,
        durationText: formatTime(recordingSeconds || 15),
        audioUrl: audioUrl,
        areaTag,
        transcription: notes.trim() || `Client voice recording regarding ${areaTag}. Priority sprint item.`,
      });

      resetRecording();
      onTriggerToast("Voice message dispatched directly to Lead Dev!");
    } catch (error) {
      console.error("[Dispatch Voice Message Error]", error);
      onTriggerToast("Failed to dispatch message. Please retry.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Audio Playback Control
  const togglePlay = (id: string, url?: string) => {
    if (!audioElementRef.current) return;

    if (playingId === id) {
      audioElementRef.current.pause();
      setPlayingId(null);
    } else {
      if (url) {
        setPlayingId(id);
        audioElementRef.current.src = url;
        audioElementRef.current.play().catch((e) => {
          console.warn("[Playback error]", e);
          setPlayingId(null);
        });
      }
    }
  };

  const filteredMessages = messages.filter((msg) => {
    if (filter === "founder") return msg.sender === "founder";
    if (filter === "client") return msg.sender === "client";
    return true;
  });

  return (
    <section className="portal-view active" data-panel="voice-messages">
      {/* Page Heading */}
      <div className="page-heading">
        <div>
          <span className="section-kicker">DIRECT VOICE STUDIO</span>
          <h2>Voice Messages & Briefs</h2>
          <p>
            Record high-fidelity audio notes directly to Nitin Kumar (Lead Developer). Skip typing long feedback — speak naturally with instant sprint dispatch.
          </p>
        </div>
      </div>

      <div className="request-layout">
        {/* Left Side: Voice Message Stream */}
        <div className="space-y-4">
          <div className="request-toolbar">
            <div className="filter-pills">
              <button
                className={filter === "all" ? "active" : ""}
                onClick={() => setFilter("all")}
              >
                All Messages
              </button>
              <button
                className={filter === "founder" ? "active" : ""}
                onClick={() => setFilter("founder")}
              >
                Founder Briefs
              </button>
              <button
                className={filter === "client" ? "active" : ""}
                onClick={() => setFilter("client")}
              >
                My Voice Notes
              </button>
            </div>
            <span className="text-xs text-slate-500 font-mono font-medium">
              {filteredMessages.length} voice notes
            </span>
          </div>

          <div className="request-list">
            {filteredMessages.length > 0 ? (
              filteredMessages.map((msg) => {
                const isFounder = msg.sender === "founder";
                const isPlaying = playingId === msg.id;

                return (
                  <article
                    key={msg.id}
                    className="request-card bg-white border border-slate-200/90 rounded-2xl p-5 shadow-xs transition-all hover:border-slate-300"
                    style={{
                      borderLeft: isFounder ? "4px solid #10b981" : "4px solid #0284c7",
                    }}
                  >
                    <div className="request-card-top flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md uppercase tracking-wider ${
                              isFounder
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : "bg-sky-50 text-sky-700 border border-sky-200"
                            }`}
                          >
                            {isFounder ? "FOUNDER VOICE BRIEF" : "CLIENT VOICE NOTE"}
                          </span>
                          {msg.areaTag && (
                            <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                              {msg.areaTag}
                            </span>
                          )}
                        </div>

                        <h3 className="text-base font-bold text-slate-900 tracking-tight pt-1 font-sans">
                          {msg.title}
                        </h3>
                        <p className="text-xs text-slate-500 font-sans">
                          By <strong className="text-slate-700 font-semibold">{msg.authorName}</strong> · {msg.createdAt}
                        </p>
                      </div>

                      <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 shrink-0">
                        {msg.durationText}
                      </span>
                    </div>

                    {/* Audio Waveform & Player Container */}
                    <div className="my-3.5 p-3 sm:p-4 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-3 sm:gap-4 shadow-2xs">
                      <button
                        type="button"
                        onClick={() => togglePlay(msg.id, msg.audioUrl)}
                        aria-label={isPlaying ? "Pause voice note" : "Play voice note"}
                        className="w-10 h-10 rounded-full bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center shrink-0 shadow-sm transition-transform active:scale-95 cursor-pointer"
                      >
                        {isPlaying ? (
                          <Pause className="w-4 h-4 text-white" />
                        ) : (
                          <Play className="w-4 h-4 text-white ml-0.5" />
                        )}
                      </button>

                      {/* Animated Frequency Waveform Bars */}
                      <div className="flex-1 flex items-center gap-1 sm:gap-1.5 h-8 overflow-hidden">
                        {[40, 75, 95, 45, 100, 60, 80, 40, 90, 65, 85, 50, 100, 70, 45, 85, 60, 95, 40, 75, 90, 55, 70].map((h, i) => (
                          <div
                            key={i}
                            className={`flex-1 rounded-full min-h-[4px] transition-all duration-150 ${
                              isPlaying ? (isFounder ? "bg-emerald-500" : "bg-sky-500") : "bg-slate-300"
                            }`}
                            style={{
                              height: isPlaying ? `${Math.max(25, Math.round(h * Math.random()))}%` : `${h}%`,
                            }}
                          />
                        ))}
                      </div>

                      <span className="text-xs font-mono text-slate-600 shrink-0 font-medium">
                        {msg.durationText}
                      </span>
                    </div>

                    {/* Transcription if available */}
                    {msg.transcription && (
                      <div className="text-xs text-slate-700 bg-slate-50/80 p-3 rounded-xl border-l-2 border-slate-300 italic leading-relaxed font-sans">
                        "{msg.transcription}"
                      </div>
                    )}

                    <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1.5 text-emerald-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{msg.status === "reviewed" ? "Reviewed by Founder" : "Transcribed & Staged"}</span>
                      </span>

                      {onDeleteVoiceMessage && (
                        <button
                          onClick={() => onDeleteVoiceMessage(msg.id)}
                          className="text-slate-400 hover:text-red-500 transition-colors p-1 cursor-pointer"
                          title="Delete voice message"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="bg-white border border-slate-200/90 rounded-2xl p-10 text-center space-y-2">
                <FileAudio className="w-10 h-10 text-slate-300 mx-auto" />
                <h3 className="text-sm font-bold text-slate-800 font-sans">No voice messages in this view</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Record an audio note using the studio panel on the right to send instructions directly to the developer team.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Interactive Audio Recording Studio Panel */}
        <aside className="request-sidebar">
          <div className="card request-form-card bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm sticky top-[100px] space-y-5 text-left">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    isRecording ? "bg-red-500 animate-ping" : "bg-emerald-500"
                  }`}
                />
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-600">
                  {isRecording ? "LIVE RECORDING..." : "VOICE RECORDER STUDIO"}
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 tracking-tight font-sans">
                Speak your feedback.
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-sans">
                Record up to 5 minutes of clear audio notes. Your message is encrypted, transcribed, and prioritized in the dev queue.
              </p>
            </div>

            {/* Microphone Permission Warning */}
            {micPermissionError && (
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-start gap-2 leading-relaxed">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong>Microphone Notice:</strong> {micPermissionError}
                </div>
              </div>
            )}

            {/* Recording HUD / Visualizer Box */}
            <div
              className={`rounded-2xl p-5 text-center border transition-all space-y-4 ${
                isRecording
                  ? "bg-red-50/80 border-red-300 shadow-sm"
                  : "bg-slate-50/90 border-slate-200"
              }`}
            >
              {/* Monospace Live Digital Timer */}
              <div className="font-mono text-3xl font-bold tracking-tight text-slate-900">
                <span className={isRecording ? "text-red-600" : "text-slate-900"}>
                  {formatTime(recordingSeconds)}
                </span>
                <span className="text-xs text-slate-400 font-normal ml-2">
                  / 05:00
                </span>
              </div>

              {/* Real-time Frequency Equalizer Bars */}
              <div className="flex items-end justify-center gap-1 h-10 px-2">
                {audioLevels.map((h, i) => (
                  <div
                    key={i}
                    className={`w-1.5 rounded-full transition-all duration-75 ${
                      isRecording ? "bg-red-500" : "bg-slate-300"
                    }`}
                    style={{
                      height: `${h}%`,
                      minHeight: "4px",
                    }}
                  />
                ))}
              </div>

              {/* Record Action Controls */}
              <div className="pt-1 flex items-center justify-center gap-2">
                {!isRecording && !audioUrl && (
                  <button
                    type="button"
                    onClick={startRecording}
                    className="w-full py-3.5 px-6 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm hover:shadow transition-all active:scale-[0.98] cursor-pointer"
                  >
                    <Mic className="w-4 h-4 text-emerald-400" />
                    <span>Start Recording</span>
                  </button>
                )}

                {isRecording && (
                  <button
                    type="button"
                    onClick={stopRecording}
                    className="w-full py-3.5 px-6 rounded-full bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-[0_0_16px_rgba(239,68,68,0.35)] transition-all active:scale-[0.98] cursor-pointer"
                  >
                    <Square className="w-4 h-4 fill-white text-white" />
                    <span>Stop Recording</span>
                  </button>
                )}

                {audioUrl && (
                  <div className="flex gap-2 w-full">
                    <button
                      type="button"
                      onClick={() => togglePlay("preview", audioUrl)}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer"
                    >
                      {playingId === "preview" ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 ml-0.5" />
                          <span>Play Preview</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={resetRecording}
                      className="py-2.5 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-semibold text-xs flex items-center gap-1 transition-all cursor-pointer shadow-2xs"
                      title="Re-record"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Re-record</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Note Details Form */}
            <form onSubmit={handleSendVoiceMessage} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-slate-600 uppercase tracking-wider block">
                  Note Title / Topic
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Hero section interaction feedback..."
                  disabled={isRecording}
                  className="w-full bg-white border border-slate-300 focus:border-slate-900 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-900 transition-colors"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-slate-600 uppercase tracking-wider block">
                  Project Area
                </label>
                <select
                  value={areaTag}
                  onChange={(e) => setAreaTag(e.target.value)}
                  disabled={isRecording}
                  className="w-full bg-white border border-slate-300 focus:border-slate-900 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-1 focus:ring-slate-900 transition-colors"
                >
                  <option value="Interactive Staging">Interactive Staging Viewport</option>
                  <option value="Homepage & Hero">Homepage & Hero Section</option>
                  <option value="Design / Typography">Design Tokens & Typography</option>
                  <option value="Mobile Navigation">Mobile Navigation & Gestures</option>
                  <option value="Pricing & Scope">Pricing, Retainer & Scope</option>
                  <option value="Other">General Question / Sync</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono font-bold text-slate-600 uppercase tracking-wider block">
                  Optional Text Summary / Keywords
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add quick bullet points or context..."
                  disabled={isRecording}
                  className="w-full bg-white border border-slate-300 focus:border-slate-900 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-900 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={!audioUrl || isRecording || isSubmitting}
                className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-sm transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-emerald-400" />
                <span>{isSubmitting ? "Dispatching..." : "Send Voice Message to Lead Dev"}</span>
              </button>
            </form>

            <div className="pt-3 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-slate-500 font-mono">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Direct encrypted line to Nitin Kumar</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Hidden Universal Audio Element */}
      <audio
        ref={audioElementRef}
        onEnded={() => setPlayingId(null)}
        onError={(e) => {
          console.warn("[Audio element error]", e);
          setPlayingId(null);
        }}
      />
    </section>
  );
}
