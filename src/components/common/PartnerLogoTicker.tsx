"use client";

import React from "react";
import Image from "next/image";
import { siteImages } from "@/data/siteImages";

interface PartnerLogoItem {
  id: string;
  name: string;
  subtitle: string;
  src: string;
  surface: "dark" | "light" | "circle";
  isWide?: boolean;
}

const PARTNER_LOGOS: PartnerLogoItem[] = [
  {
    id: "team-11",
    name: "TEAM 11 CM SHRI",
    subtitle: "Team No. 297",
    src: siteImages.logo.main,
    surface: "circle",
  },
  {
    id: "nrl",
    name: "National Robotics League",
    subtitle: "NRL 2026 HYPERDRIVE",
    src: "/images/partners/nrl-logo.png",
    surface: "dark",
    isWide: true,
  },
  {
    id: "tis",
    name: "The Innovation Story",
    subtitle: "Robotics Ecosystem",
    src: "/images/partners/tis-innovation-story.png",
    surface: "light",
    isWide: true,
  },
  {
    id: "cm-shri-rohini",
    name: "CM SHRI Rohini, Sec-11",
    subtitle: "School Chapter",
    src: "/images/partners/cm-shri-rohini.jpg",
    surface: "circle",
  },
  {
    id: "cm-shri-school",
    name: "CM SHRI School",
    subtitle: "Gyanam Pragati Margah",
    src: "/images/partners/cm-shri-school.jpg",
    surface: "light",
  },
];

export default function PartnerLogoTicker() {
  const repeatedLogos = [...PARTNER_LOGOS, ...PARTNER_LOGOS, ...PARTNER_LOGOS];

  return (
    <section
      aria-label="Affiliations and Team Logo Strip"
      className="relative w-full py-5 sm:py-6 border-b border-[#8B5CF6]/20 bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-3.5 flex items-center justify-between gap-4">
        <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-[0.22em] text-[#7E8B9F]">
          LEAGUE, SCHOOL &amp; TEAM AFFILIATIONS
        </span>
        <span className="hidden sm:inline-block text-[10px] font-mono text-[#7E8B9F]">
          Hover to pause
        </span>
      </div>

      {/* Interactive Scrolling Container with Gradient Edge Fade & Hover-Pause */}
      <div className="group relative w-full overflow-hidden">
        {/* Left & Right Theme-Aware Gradient Edge Fades */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-28 z-10"
          style={{
            background: "linear-gradient(to right, var(--bg-primary) 15%, transparent)",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-28 z-10"
          style={{
            background: "linear-gradient(to left, var(--bg-primary) 15%, transparent)",
          }}
          aria-hidden="true"
        />

        {/* Seamless Scrolling Loop Track (pauses on hover via Tailwind) */}
        <div
          className="animate-marquee group-hover:[animation-play-state:paused] flex items-center gap-5 sm:gap-8 py-1.5"
          style={{ animationDuration: "30s" }}
        >
          {repeatedLogos.map((logo, idx) => (
            <div
              key={`${logo.id}-${idx}`}
              className="spatial-pill flex items-center gap-3.5 px-4 py-2.5 rounded-2xl flex-shrink-0 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#E91E79]/60"
            >
              {/* Logo Container tailored to each logo's native backdrop */}
              <div
                className={`relative flex-shrink-0 overflow-hidden flex items-center justify-center ${
                  logo.surface === "circle"
                    ? "w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[#273449]/40 bg-[#080D19]"
                    : logo.surface === "dark"
                    ? "w-28 sm:w-32 h-11 sm:h-12 rounded-xl bg-[#050505] px-2 border border-white/10"
                    : logo.isWide
                    ? "w-24 sm:w-28 h-11 sm:h-12 rounded-xl bg-white px-2 border border-slate-200"
                    : "w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white p-0.5 border border-slate-200"
                }`}
              >
                <Image
                  src={logo.src}
                  alt={logo.name}
                  fill
                  sizes="(max-width: 640px) 120px, 140px"
                  className={
                    logo.surface === "circle"
                      ? "object-cover"
                      : "object-contain p-1"
                  }
                />
              </div>

              <div className="pr-1">
                <div className="font-display font-bold text-xs sm:text-sm text-white whitespace-nowrap leading-tight">
                  {logo.name}
                </div>
                <div className="text-[10px] font-mono text-[#7E8B9F] whitespace-nowrap mt-0.5">
                  {logo.subtitle}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
