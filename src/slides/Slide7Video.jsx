import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  RotateCcw,
  Upload,
  Film,
} from 'lucide-react';

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function Slide7Video({ isActive }) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const fileInputRef = useRef(null);

  const [videoSrc, setVideoSrc] = useState('/ai-video.mp4');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const vid = videoRef.current;
    if (!isActive && vid && !vid.paused) {
      vid.pause();
      setIsPlaying(false);
    }
    return () => {
      if (vid && !vid.paused) {
        vid.pause();
      }
    };
  }, [isActive]);

  useEffect(() => {
    return () => {
      if (videoSrc.startsWith('blob:')) {
        URL.revokeObjectURL(videoSrc);
      }
    };
  }, [videoSrc]);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid || hasError) return;
    if (vid.paused) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !isMuted;
    vid.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    const vid = videoRef.current;
    setVolume(val);
    if (vid) {
      vid.volume = val;
      vid.muted = val === 0;
    }
    setIsMuted(val === 0);
  };

  const handleSeek = (e) => {
    const val = parseFloat(e.target.value);
    const vid = videoRef.current;
    setCurrentTime(val);
    if (vid) {
      vid.currentTime = val;
    }
  };

  const handleRestartVideo = () => {
    const vid = videoRef.current;
    if (!vid || hasError) return;
    vid.currentTime = 0;
    vid.play().catch(() => {});
  };

  const handlePlayerFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  const handleLocalFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setHasError(false);
    setCurrentTime(0);
    setVideoSrc(objectUrl);
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="mx-auto flex h-full w-full max-w-6xl flex-col items-center justify-center">
      {/* Minimal Editorial Cinema Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mb-4 flex w-full max-w-4xl items-end justify-between"
      >
        <div>
          <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span className="font-mono font-bold text-[#2563EB]">06</span>
            <span className="h-px w-5 bg-slate-300" />
            <span>Visual Showcase</span>
          </div>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
            Vision 2050
          </h2>
        </div>

        {/* Live Waveform Indicator when playing */}
        <div className="flex items-center gap-1.5 pb-1">
          {[0, 1, 2, 3].map((bar) => (
            <motion.span
              key={bar}
              animate={
                isPlaying
                  ? { height: [6, 18, 8, 15, 6] }
                  : { height: 6 }
              }
              transition={{
                duration: 0.9,
                delay: bar * 0.12,
                repeat: isPlaying ? Infinity : 0,
              }}
              className="w-1 rounded-full bg-[#2563EB]"
            />
          ))}
          <span className="ml-1.5 font-mono text-xs font-semibold text-slate-400">
            {isPlaying ? 'PLAYING' : 'READY'}
          </span>
        </div>
      </motion.div>

      {/* Ambient Cinema Backlight + 16:9 Frame */}
      <div className="relative w-full max-w-4xl">
        <div
          className={`pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-r from-[#2563EB]/20 via-sky-400/15 to-indigo-500/20 blur-2xl transition-opacity duration-700 ${
            isPlaying ? 'opacity-100' : 'opacity-45'
          }`}
        />

        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex w-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-[#0F172A] shadow-[0_28px_70px_rgba(15,23,42,0.20)]"
        >
          <div className="relative aspect-video w-full bg-slate-950">
            <video
              ref={videoRef}
              src={videoSrc}
              preload="metadata"
              playsInline
              onClick={togglePlay}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              onLoadedMetadata={(e) => {
                setDuration(e.currentTarget.duration || 0);
                setHasError(false);
              }}
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
              onError={() => {
                setHasError(true);
                setIsPlaying(false);
              }}
              className="h-full w-full cursor-pointer object-contain"
            />

            {!isPlaying && !hasError && (
              <button
                type="button"
                onClick={togglePlay}
                aria-label="Play Vision 2050 video"
                className="group absolute inset-0 flex items-center justify-center bg-slate-950/20 transition-colors hover:bg-slate-950/30"
              >
                <span className="flex h-18 w-18 items-center justify-center rounded-full bg-white/95 text-[#0F172A] shadow-[0_18px_40px_rgba(0,0,0,0.35)] ring-8 ring-white/20 backdrop-blur-md transition-transform duration-200 group-hover:scale-108 group-hover:bg-[#2563EB] group-hover:text-white">
                  <Play className="ml-1 h-7 w-7 fill-current" />
                </span>
              </button>
            )}

            {hasError && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-slate-900 to-[#0F172A] p-8 text-center text-white">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-sky-300">
                  <Film className="h-6 w-6" />
                </div>
                <h3 className="text-base font-bold">Video file: /ai-video.mp4</h3>
                <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-400">
                  Drop <code className="text-sky-300">ai-video.mp4</code> into{' '}
                  <code className="text-sky-300">public/</code> or open it directly below.
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setHasError(false);
                      setVideoSrc(`/ai-video.mp4?t=${Date.now()}`);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:bg-white/20"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reload
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    Choose MP4
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="video/mp4,video/*"
                    onChange={handleLocalFileSelect}
                    className="hidden"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Sleek Control Bar */}
          <div className="flex flex-wrap items-center gap-3 border-t border-slate-200 bg-white/95 px-4 py-2.5 text-[#0F172A] backdrop-blur-md">
            <button
              type="button"
              onClick={togglePlay}
              disabled={hasError}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0F172A] text-white transition-all hover:bg-[#2563EB] active:scale-95 disabled:opacity-40"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5 fill-current" />
              ) : (
                <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
              )}
            </button>

            <button
              type="button"
              onClick={handleRestartVideo}
              disabled={hasError}
              title="Replay"
              className="flex h-8 w-8 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-[#0F172A] disabled:opacity-40"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>

            <div className="flex flex-1 items-center gap-2.5">
              <span className="w-10 text-right font-mono text-xs font-semibold text-slate-600 tabular-nums">
                {formatTime(currentTime)}
              </span>
              <div className="relative flex flex-1 items-center">
                <div className="pointer-events-none absolute right-0 left-0 h-1.5 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full bg-[#2563EB]"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <input
                  type="range"
                  min={0}
                  max={duration || 0}
                  step={0.1}
                  value={currentTime}
                  disabled={hasError || duration === 0}
                  onChange={handleSeek}
                  aria-label="Scrubber"
                  className="video-range relative z-10 w-full"
                />
              </div>
              <span className="w-10 font-mono text-xs font-medium text-slate-400 tabular-nums">
                {formatTime(duration)}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
                className="flex h-8 w-8 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4 text-slate-400" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                aria-label="Volume"
                className="video-range hidden w-20 sm:block"
                style={{
                  background: `linear-gradient(to right, #2563EB ${
                    (isMuted ? 0 : volume) * 100
                  }%, #E2E8F0 ${(isMuted ? 0 : volume) * 100}%)`,
                  height: '6px',
                  borderRadius: '9999px',
                }}
              />
            </div>

            <button
              type="button"
              onClick={handlePlayerFullscreen}
              title="Fullscreen video"
              className="flex h-8 w-8 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 hover:text-[#2563EB]"
            >
              <Maximize className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
