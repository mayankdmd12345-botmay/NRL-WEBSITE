"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Shield,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useData } from "@/context/DataContext";
import { siteImages } from "@/data/siteImages";
import TextDecoder from "@/components/common/TextDecoder";
import AnimatedText from "@/components/common/AnimatedText";

export default function Hero() {
  const { siteSettings } = useData();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const manualMuteRef = useRef(false);
  const isHeroVisibleRef = useRef(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const vid = videoRef.current;
    const sec = sectionRef.current;
    if (!vid || !sec) return;

    const tryEnableAudio = () => {
      if (manualMuteRef.current || !isHeroVisibleRef.current) return;
      vid.muted = false;
      vid.volume = 0.85;
      vid.play()
        .then(() => {
          setIsMuted(false);
          setIsPlaying(true);
        })
        .catch(() => {
          // Browser autoplay policy blocked unmuted playback until first gesture
          vid.muted = true;
          setIsMuted(true);
          vid.play().catch(() => {});
        });
    };

    const disableAudio = () => {
      vid.muted = true;
      setIsMuted(true);
    };

    // Initial attempt on landing page load
    tryEnableAudio();

    // If browser blocked initial unmuted autoplay, enable on first user gesture while on hero
    const handleFirstGesture = () => {
      if (isHeroVisibleRef.current && !manualMuteRef.current && vid.muted) {
        tryEnableAudio();
      }
    };
    window.addEventListener("pointerdown", handleFirstGesture, { passive: true });
    window.addEventListener("keydown", handleFirstGesture, { passive: true });

    // Auto-enable audio when on landing page hero, auto-disable when scrolled down
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio >= 0.35;
        isHeroVisibleRef.current = visible;
        if (visible) {
          if (!manualMuteRef.current) {
            tryEnableAudio();
          }
        } else {
          disableAudio();
        }
      },
      { threshold: [0, 0.35, 0.65] }
    );

    observer.observe(sec);

    return () => {
      observer.disconnect();
      window.removeEventListener("pointerdown", handleFirstGesture);
      window.removeEventListener("keydown", handleFirstGesture);
    };
  }, []);

  const toggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleAudio = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !vid.muted;
    manualMuteRef.current = nextMuted;
    vid.muted = nextMuted;
    if (!nextMuted) {
      vid.volume = 0.85;
      if (vid.paused) {
        vid.play().catch(() => {});
        setIsPlaying(true);
      }
    }
    setIsMuted(nextMuted);
  };

  return (
    <section
      ref={sectionRef}
      className="cinematic-keep-dark relative w-full bg-transparent overflow-hidden border-b border-[#8B5CF6]/20 min-h-[600px] lg:min-h-[690px] flex items-center"
    >
      {/* ── FULL-WIDTH ENHANCED BACKGROUND VIDEO ───────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="auto"
          poster={siteImages.hero.winningTeam}
          style={{ transform: "translateZ(0)" }}
          className="w-full h-full object-cover object-center brightness-105 contrast-110 saturate-115"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
        {/* Light left-side readability gradient so video stays vivid & clearly visible */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080D19]/75 via-[#080D19]/25 to-transparent" />
        {/* Subtle bottom vignette to blend smoothly with page */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-[#080D19] to-transparent opacity-85" />
      </div>

      {/* ── Decorative accent lines (left edge) ─────────────────────────────── */}
      <div className="hidden lg:block absolute left-0 top-0 bottom-0 w-10 z-20 pointer-events-none opacity-60">
        <div className="h-full w-2 bg-[#E91E79] transform -skew-x-12 translate-x-2" />
        <div className="h-full w-1.5 bg-[#168CFF] transform -skew-x-12 translate-x-6 mt-12" />
      </div>

      {/* ── HERO CONTENT ────────────────────────────────────────────────────── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 sm:py-16 lg:py-20 w-full">
        <div className="max-w-3xl">
          {/* Top metadata spatial pills */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-5 animate-word-rise" style={{ animationDelay: "40ms" }}>
            <span className="spatial-pill inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold font-tech uppercase tracking-widest text-[#168CFF]">
              <Shield className="w-3.5 h-3.5" />
              {siteSettings.competition.split("—")[0].trim()}
            </span>
            <span className="spatial-pill inline-flex items-center px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold font-mono uppercase tracking-widest text-[#E91E79]">
              Team No. {siteSettings.teamNumber}
            </span>
            <span className="text-[11px] sm:text-xs font-mono text-white/90 drop-shadow">
              HYPERDRIVE SEASON
            </span>
          </div>

          {/* Main Kinetic Headline in HKG Wide Fluid Typography */}
          <h1 className="font-hkg-wide font-black fluid-hero-title tracking-wide text-white uppercase mb-4 drop-shadow-[0_2px_12px_rgba(8,13,25,0.85)]">
            <AnimatedText text="TEAM 11" staggerMs={45} baseDelayMs={30} />{" "}
            <span
              className="animate-word-rise type-kinetic-gradient"
              style={{ animationDelay: "150ms" }}
            >
              CM SHRI
            </span>
          </h1>

          {/* NRL / Competition Label with TextDecoder */}
          <div
            className="text-sm font-wide font-semibold tracking-[0.14em] text-[#E2E8F0] uppercase mb-5 flex flex-wrap items-center gap-2 animate-word-rise drop-shadow"
            style={{ animationDelay: "180ms" }}
          >
            <span>NATIONAL ROBOTICS LEAGUE 2026 —</span>
            <TextDecoder
              text="HYPERDRIVE"
              className="text-[#168CFF] font-bold"
              triggerOnScroll={false}
            />
          </div>

          {/* Tagline Bar with Animated Accent Line */}
          <div
            className="flex items-center gap-3 mb-6 animate-word-rise"
            style={{ animationDelay: "220ms" }}
          >
            <div className="w-10 h-[3px] bg-gradient-to-r from-[#E91E79] via-[#8B5CF6] to-[#168CFF] rounded-full animate-pulse-bar" />
            <p className="font-tech text-base sm:text-lg font-bold tracking-[0.2em] text-white uppercase drop-shadow">
              {siteSettings.tagline}
            </p>
            <div className="hidden sm:block flex-1 h-[1px] bg-gradient-to-r from-white/30 to-transparent" />
          </div>

          {/* Subheading text */}
          <p
            className="text-sm sm:text-base lg:text-lg text-[#E2E8F0] leading-relaxed max-w-xl mb-8 animate-word-rise drop-shadow-[0_1px_8px_rgba(8,13,25,0.9)]"
            style={{ animationDelay: "260ms" }}
          >
            {siteSettings.heroText.subheading}
          </p>

          {/* CTA Button */}
          <div
            className="flex flex-wrap items-center gap-4 mb-8 animate-word-rise"
            style={{ animationDelay: "280ms" }}
          >
            <Link
              href={siteSettings.heroText.primaryButtonLink || "/team-portfolio"}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-gradient-to-r from-[#E91E79] via-[#A838A8] to-[#168CFF] hover:opacity-95 text-white font-wide font-bold text-xs sm:text-sm tracking-wider uppercase transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-[#E91E79]"
            >
              <span>{siteSettings.heroText.primaryButtonText || "EXPLORE OUR JOURNEY"}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Award Badges row */}
          <div
            className="pt-4 border-t border-white/20 flex flex-wrap items-center gap-4 text-xs text-white animate-word-rise drop-shadow"
            style={{ animationDelay: "320ms" }}
          >
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#E91E79]" />
              <span className="font-semibold">Autonomous Challenge Winner — 2026</span>
            </div>
            <span className="hidden sm:inline text-white/40">•</span>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#168CFF]" />
              <span className="font-semibold">Changemaker Challenge Winner — 2026</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom-right Video Audio & Playback Controls ────────────────────── */}
      <div className="absolute bottom-5 right-4 z-20 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={toggleAudio}
          className={`spatial-pill px-3.5 py-1.5 rounded-full text-[11px] font-mono flex items-center gap-1.5 transition-colors ${
            isMuted
              ? "text-[#E91E79] border-[#E91E79]/60 hover:border-[#E91E79]"
              : "text-emerald-400 border-emerald-500/50 hover:border-emerald-400"
          }`}
          aria-label={isMuted ? "Unmute background video" : "Mute background video"}
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          <span>{isMuted ? "ENABLE SOUND" : "SOUND ON (AUTO)"}</span>
        </button>
        <button
          type="button"
          onClick={toggleVideo}
          className="spatial-pill px-3 py-1.5 rounded-full text-[11px] font-mono text-white hover:border-[#168CFF] flex items-center gap-1.5 transition-colors"
          aria-label={isPlaying ? "Pause background video" : "Play background video"}
        >
          {isPlaying ? <Pause className="w-3 h-3 text-[#168CFF]" /> : <Play className="w-3 h-3 text-[#E91E79]" />}
          <span>{isPlaying ? "LIVE BG" : "PAUSED"}</span>
        </button>
        <div className="spatial-pill px-3 py-1.5 rounded-full text-[11px] font-tech text-[#B8C1D1] hidden sm:block">
          Official Winning Team • NRL 2026 HYPERDRIVE
        </div>
      </div>
    </section>
  );
}
