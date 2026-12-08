"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, RotateCcw, Sparkles, MoveHorizontal } from "lucide-react";
import CircularGallery from "@/components/common/CircularGallery";
import KineticSplitHeading from "@/components/common/KineticSplitHeading";
import { siteImages } from "@/data/siteImages";
import { useData } from "@/context/DataContext";
import { useTheme } from "@/context/ThemeContext";

interface HeroCircularGalleryProps {
  showViewAllLink?: boolean;
  title?: string;
  subtitle?: string;
}

const FILTER_OPTIONS = [
  "All Photos",
  "Highlights",
  "Team",
  "Robots",
  "Competition",
  "Awards",
] as const;

export default function HeroCircularGallery({
  showViewAllLink = false,
  title = "ANIMATED PHOTO GALLERY",
  subtitle = "Drag or wheel-scroll horizontally to spin through all Team 11 CM SHRI & NRL 2026 photographs in 3D WebGL.",
}: HeroCircularGalleryProps) {
  const { gallery } = useData();
  const { theme } = useTheme();
  const [resetKey, setResetKey] = useState(0);
  const [activeFilter, setActiveFilter] = useState<(typeof FILTER_OPTIONS)[number]>("All Photos");

  const highlightItems = useMemo(
    () => [
      { image: siteImages.hero.winningTeam, text: "2026 Champions" },
      { image: siteImages.team.groupWithRobot, text: "Team 11 & Robot" },
      { image: siteImages.awards.trophyAutonomous, text: "Autonomous Trophy" },
      { image: siteImages.awards.trophyChangemaker, text: "Changemaker Award" },
      { image: siteImages.robot.competition, text: "HyperDrive-V1" },
      { image: siteImages.awards.ceremonyStage, text: "Award Ceremony" },
      { image: siteImages.branding.bannerFabric, text: "NRL 2026 Arena" },
      { image: siteImages.team.jerseyDesign, text: "Official Jersey" },
    ],
    []
  );

  const allPhotoItems = useMemo(() => {
    const seen = new Set<string>();
    const combined: { image: string; text: string; category: string }[] = [];

    for (const h of highlightItems) {
      if (!seen.has(h.image)) {
        seen.add(h.image);
        combined.push({ ...h, category: "Highlights" });
      }
    }

    for (const g of gallery) {
      if (!g.isVideo && g.imageUrl && !seen.has(g.imageUrl)) {
        seen.add(g.imageUrl);
        combined.push({
          image: g.imageUrl,
          text: g.title.replace(/\s*\(.*?\)\s*/g, "").slice(0, 26),
          category: g.category,
        });
      }
    }
    return combined;
  }, [gallery, highlightItems]);

  const displayedItems = useMemo(() => {
    if (activeFilter === "All Photos") {
      return allPhotoItems.map(({ image, text }) => ({ image, text }));
    }
    if (activeFilter === "Highlights") {
      return highlightItems;
    }
    const filtered = allPhotoItems
      .filter((item) => item.category === activeFilter)
      .map(({ image, text }) => ({ image, text }));
    return filtered.length > 0 ? filtered : highlightItems;
  }, [activeFilter, allPhotoItems, highlightItems]);

  const labelColor =
    theme === "dark" ? "#FFFFFF" : theme === "crimson" ? "#111827" : "#0F172A";

  return (
    <div className="space-y-5">
      {/* Section Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E91E79]/15 border border-[#E91E79]/30 text-[#E91E79] text-[11px] font-mono font-bold uppercase tracking-widest mb-2.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>3D WEBGL GALLERY • {displayedItems.length} PHOTOS</span>
          </div>
          <div>
            <KineticSplitHeading
              prefix={title.split(" ").slice(0, -1).join(" ")}
              highlight={title.split(" ").slice(-1)[0]}
              fontVariant="tanker"
              className="fluid-section-title"
              showUnderline
            />
          </div>
          <p className="text-xs sm:text-sm text-[#B8C1D1] mt-2 max-w-2xl">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="spatial-pill px-3 py-1.5 rounded-full text-[11px] font-mono text-[#B8C1D1] inline-flex items-center gap-1.5">
            <MoveHorizontal className="w-3.5 h-3.5 text-[#168CFF]" />
            Drag or Wheel to Spin
          </span>
          {showViewAllLink && (
            <Link
              href="/gallery"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#E91E79] via-[#8B5CF6] to-[#168CFF] text-white font-wide font-bold text-xs uppercase tracking-wider hover:opacity-95 transition-opacity"
            >
              <span>Full Archive</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* Category Switcher Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
        {FILTER_OPTIONS.map((cat) => {
          const isSelected = activeFilter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setActiveFilter(cat);
                setResetKey((k) => k + 1);
              }}
              className={`px-3 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider border transition-colors whitespace-nowrap flex-shrink-0 ${
                isSelected
                  ? "bg-gradient-to-r from-[#E91E79] to-[#168CFF] text-white border-transparent font-bold"
                  : "spatial-pill text-[#B8C1D1] hover:border-[#168CFF]"
              }`}
            >
              {cat === "All Photos" ? `All Photos (${allPhotoItems.length})` : cat}
            </button>
          );
        })}
      </div>

      {/* CircularGallery Frame */}
      <div className="spatial-panel relative w-full h-[320px] sm:h-[460px] lg:h-[540px] rounded-[24px] sm:rounded-[36px] border border-[#8B5CF6]/25 overflow-hidden touch-pan-y">
        <div className="absolute top-0 left-0 right-0 h-1 gradient-accent-bar z-10 opacity-85" />

        <CircularGallery
          key={`${resetKey}-${theme}`}
          items={displayedItems}
          bend={3.2}
          textColor={labelColor}
          borderRadius={0.08}
          font="bold 26px Manrope, sans-serif"
          scrollEase={0.04}
          scrollSpeed={2.5}
        />

        <button
          type="button"
          onClick={() => setResetKey((prev) => prev + 1)}
          className="cinematic-keep-dark absolute bottom-5 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#0A0215]/85 hover:bg-[#101827] border border-[#8B5CF6]/40 hover:border-[#E91E79] text-white font-wide font-bold text-xs tracking-wider uppercase transition-all active:scale-95 z-10 backdrop-blur-md"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#168CFF]" />
          <span>Reset Gallery</span>
        </button>
      </div>
    </div>
  );
}
