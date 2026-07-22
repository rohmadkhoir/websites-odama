"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function ShowreelOverlay({ open, onClose }: Props) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);

  // Enter / exit animation + custom cursor
  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    if (open) {
      document.body.classList.add("showreel-open");
      gsap.fromTo(
        overlay,
        { opacity: 0 },
        { opacity: 1, duration: 0.6, ease: "power2.out" }
      );
      gsap.fromTo(
        ".showreel-controls",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, delay: 0.3, ease: "power3.out" }
      );
      videoRef.current?.play().catch(() => {});
      setPlaying(true);
    } else {
      document.body.classList.remove("showreel-open");
      videoRef.current?.pause();
    }

    const moveCursor = (e: MouseEvent) => {
      if (!cursorRef.current) return;
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.35,
        ease: "power2.out",
      });
    };
    if (open) window.addEventListener("mousemove", moveCursor);
    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.body.classList.remove("showreel-open");
    };
  }, [open]);

  // Progress bar
  useEffect(() => {
    if (!open) return;
    const video = videoRef.current;
    const bar = progressRef.current;
    if (!video || !bar) return;
    const update = () => {
      if (video.duration) {
        bar.style.width = `${(video.currentTime / video.duration) * 100}%`;
      }
    };
    video.addEventListener("timeupdate", update);
    return () => video.removeEventListener("timeupdate", update);
  }, [open]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[90] bg-[#010101]"
      onClick={onClose}
    >
      {/* Showreel video — clicking it exits back to section 3 */}
      <video
        ref={videoRef}
        src="/showreelz.mp4"
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        loop
        playsInline
        muted={muted}
      />
      <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-b from-transparent to-black/70" />

      {/* Player pill */}
      <div
        className="showreel-controls absolute bottom-[60px] left-1/2 h-[72px] w-[750px] max-w-[90vw] -translate-x-1/2 overflow-hidden rounded-[200px] border border-[#0a0a0a] bg-black shadow-[0px_0px_60px_0px_rgba(0,0,0,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Play / pause */}
        <button
          type="button"
          aria-label={playing ? "Pause" : "Play"}
          onClick={togglePlay}
          className="absolute left-[10px] top-[10px] flex size-[52px] items-center justify-center rounded-full border border-white/10 bg-white/5"
        >
          {playing ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/figma/icon-pause.svg" alt="" className="size-[24px]" />
          ) : (
            <svg viewBox="0 0 24 24" className="size-[22px] fill-white">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        {/* Progress */}
        <div className="absolute left-[71px] top-1/2 h-[5px] w-[calc(100%-144px)] -translate-y-1/2 rounded-[10px] bg-[#d9d9d9]/20">
          <div
            ref={progressRef}
            className="h-full w-0 rounded-[10px] bg-white"
          />
        </div>

        {/* Volume */}
        <button
          type="button"
          aria-label={muted ? "Unmute" : "Mute"}
          onClick={() => setMuted((m) => !m)}
          className={`absolute right-[10px] top-[10px] flex size-[52px] items-center justify-center rounded-full border border-white/10 bg-white/5 ${muted ? "opacity-50" : ""}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/icon-volume.svg" alt="" className="size-[24px]" />
        </button>
      </div>

      {/* Custom cursor — acts as the exit button */}
      <div
        ref={cursorRef}
        className="pointer-events-none fixed left-0 top-0 z-[95]"
      >
        <div className="flex size-[64px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/80 backdrop-blur">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/figma/icon-close.svg" alt="" className="size-[24px]" />
        </div>
      </div>
    </div>
  );
}
