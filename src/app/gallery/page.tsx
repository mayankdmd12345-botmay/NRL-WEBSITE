"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { Eye, Play, Film, SlidersHorizontal, Search, LayoutGrid, Rows3, PlayCircle, X } from "lucide-react";
import { motion } from "framer-motion";
import { useData } from "@/context/DataContext";
import Lightbox from "@/components/common/Lightbox";
import ScrollReveal from "@/components/common/ScrollReveal";
import HeroCircularGallery from "@/components/common/HeroCircularGallery";
import GlowingEdgeCard from "@/components/common/GlowingEdgeCard";
import PageHeroBanner from "@/components/common/PageHeroBanner";
import AnimatedCounter from "@/components/common/AnimatedCounter";

const categories = [
  "All",
  "Videos",
  "Team",
  "Robots",
  "Competition",
  "Engineering",
  "Workshops",
  "Awards",
  "Behind the Scenes",
] as const;

export default function GalleryPage() {
  const { gallery } = useData();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [layoutMode, setLayoutMode] = useState<"grid" | "compact">("grid");
  const [photoGrade, setPhotoGrade] = useState<"vivid" | "natural" | "blueprint">("vivid");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const totalPhotos = useMemo(() => gallery.filter((g) => !g.isVideo).length, [gallery]);
  const totalVideos = useMemo(() => gallery.filter((g) => g.isVideo).length, [gallery]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return gallery.filter((item) => {
      const catOk = selectedCategory === "All" || item.category === selectedCategory;
      if (!catOk) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.caption.toLowerCase().includes(q)
      );
    });
  }, [gallery, selectedCategory, searchQuery]);

  const photoGradeClass =
    photoGrade === "vivid"
      ? "brightness-110 contrast-110 saturate-125"
      : photoGrade === "blueprint"
      ? "brightness-105 contrast-115 saturate-75 hue-rotate-15"
      : "brightness-100 contrast-100 saturate-100";

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const lightboxImages = filteredItems.map((item) => ({
    url: item.imageUrl,
    videoUrl: item.videoUrl,
    isVideo: item.isVideo,
    title: item.title,
    caption: `${item.caption} • [Category: ${item.category}]`,
  }));

  return (
    <div className="min-h-screen bg-transparent py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* HEADER */}
        <PageHeroBanner
          badge="MEDIA REPOSITORY"
          telemetryTag="TEAM 11 CM SHRI • NRL 2026"
          titlePrefix="PHOTO & VIDEO"
          titleHighlight="GALLERY"
          subtitle="Visual Archive: Competition Moments, Robot Hardware, and Team Memories."
          description="Browse our collection of authentic competition photographs, award presentations, robot assembly snapshots, and team spirit from the National Robotics League 2026 season."
          accent="magenta"
          metrics={[
            { label: "Total Media", value: gallery.length, accent: "magenta" },
            { label: "High-Res Photos", value: totalPhotos, accent: "blue" },
            { label: "Arena Videos", value: totalVideos, accent: "violet" },
            { label: "Categories", value: categories.length - 1, accent: "emerald" },
          ]}
        >
          {/* SEARCH, VIEW MODE & SLIDESHOW CONTROLS */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#7E8B9F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search photos, videos, trophies, robot..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#080D19]/85 border border-[#273449] focus:border-[#168CFF] text-xs text-white placeholder:text-[#7E8B9F] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#7E8B9F] hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex p-1 rounded-xl bg-[#080D19]/85 border border-[#273449]">
                <button
                  type="button"
                  onClick={() => setLayoutMode("grid")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors ${
                    layoutMode === "grid" ? "bg-[#168CFF] text-white" : "text-[#B8C1D1] hover:text-white"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  Grid
                </button>
                <button
                  type="button"
                  onClick={() => setLayoutMode("compact")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-mono transition-colors ${
                    layoutMode === "compact" ? "bg-[#168CFF] text-white" : "text-[#B8C1D1] hover:text-white"
                  }`}
                >
                  <Rows3 className="w-3.5 h-3.5" />
                  Dense
                </button>
              </div>

              {filteredItems.length > 0 && (
                <button
                  type="button"
                  onClick={() => openLightbox(0)}
                  className="btn-specular inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#E91E79] to-[#168CFF] text-white text-xs font-heading font-bold uppercase tracking-wider shadow"
                >
                  <PlayCircle className="w-4 h-4" />
                  <span>Open Lightbox</span>
                </button>
              )}
            </div>
          </div>
        </PageHeroBanner>

        {/* FILTER PILLS & PHOTO ENHANCEMENT CONTROLS */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#273449]/70 pb-5">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider transition-colors border ${
                    isSelected
                      ? "text-white border-transparent"
                      : "spatial-pill text-[#B8C1D1] hover:border-white hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="gallery-cat-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#E91E79]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono text-[#7E8B9F] flex items-center gap-1.5 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#168CFF]" />
              PHOTO GRADE:
            </span>
            {[
              { id: "vivid", label: "Vivid HDR" },
              { id: "natural", label: "Natural" },
              { id: "blueprint", label: "Cool Tech" },
            ].map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setPhotoGrade(g.id as "vivid" | "natural" | "blueprint")}
                className={`px-2.5 py-1 rounded text-[11px] font-mono border transition-colors ${
                  photoGrade === g.id
                    ? "bg-[#168CFF] text-white border-[#168CFF]"
                    : "bg-[#080D19]/75 text-[#B8C1D1] border-[#273449] hover:border-white/40"
                }`}
              >
                {g.label}
              </button>
            ))}
            <span className="text-[11px] font-mono text-[#7E8B9F] ml-2">
              (<AnimatedCounter value={filteredItems.length} /> items)
            </span>
          </div>
        </div>

        {/* INTERACTIVE 3D CIRCULAR GALLERY SHOWCASE */}
        <ScrollReveal animation="fade-up" duration={520}>
          <HeroCircularGallery />
        </ScrollReveal>

        {/* GALLERY GRID */}
        {filteredItems.length === 0 ? (
          <div className="bg-[#101827] border border-[#273449] rounded-lg p-12 text-center text-xs text-[#7E8B9F]">
            No media items matched &ldquo;{searchQuery || selectedCategory}&rdquo;. Clear search or choose &ldquo;All&rdquo; above.
          </div>
        ) : (
          <div
            className={
              layoutMode === "compact"
                ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
                : "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
            }
          >
            {filteredItems.map((item, index) => (
              <ScrollReveal
                key={item.id}
                animation="fade-up"
                delay={(index % 6) * 50}
                duration={500}
                className="h-full"
              >
                <GlowingEdgeCard
                  className="rounded-xl cursor-pointer h-full"
                  innerClassName="justify-between"
                  onClick={() => openLightbox(index)}
                >
                  <div className="relative w-full h-52 bg-[#080D19] overflow-hidden flex items-center justify-center">
                    {item.isVideo ? (
                      <>
                        <video
                          src={item.videoUrl || item.imageUrl}
                          preload="metadata"
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                          muted
                          playsInline
                        />
                        {/* Play Button Overlay */}
                        <div className="absolute inset-0 bg-[#080D19]/40 group-hover:bg-[#080D19]/20 transition-colors flex items-center justify-center">
                          <span className="w-12 h-12 rounded-full bg-[#E91E79] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform border border-white/25">
                            <Play className="w-5 h-5 fill-white ml-0.5" />
                          </span>
                        </div>
                        {/* Video Pill */}
                        <span className="absolute top-2 right-2 text-[10px] font-tech font-bold uppercase tracking-wider bg-[#E91E79] text-white px-2 py-0.5 rounded shadow flex items-center gap-1">
                          <Film className="w-3 h-3" /> VIDEO
                        </span>
                      </>
                    ) : (
                      <>
                        <Image
                          src={item.imageUrl}
                          alt={item.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                          className={`object-cover group-hover:scale-105 transition-transform duration-300 ${photoGradeClass}`}
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-[#080D19]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="p-2 rounded-full bg-[#080D19]/80 border border-[#273449] text-white">
                            <Eye className="w-4 h-4 text-[#168CFF]" />
                          </span>
                        </div>
                      </>
                    )}
                    <span className="absolute top-2 left-2 text-[10px] font-tech uppercase tracking-wider bg-[#080D19]/85 text-[#168CFF] px-2 py-0.5 rounded border border-[#273449]">
                      {item.category}
                    </span>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                    <div>
                      <h3 className="font-heading font-bold text-sm text-white line-clamp-1 group-hover:text-[#168CFF] transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-[#B8C1D1] line-clamp-2 mt-1">
                        {item.caption}
                      </p>
                    </div>
                    {item.date && (
                      <div className="text-[10px] font-mono text-[#7E8B9F] pt-2 border-t border-[#273449]/50 flex items-center justify-between">
                        <span>Season {item.date}</span>
                        {item.isVideo && (
                          <span className="text-[#E91E79] font-bold">Watch Video</span>
                        )}
                      </div>
                    )}
                  </div>
                </GlowingEdgeCard>
              </ScrollReveal>
            ))}
          </div>
        )}

      </div>

      {/* Accessible Lightbox */}
      <Lightbox
        isOpen={lightboxOpen}
        images={lightboxImages}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : lightboxImages.length - 1))}
        onNext={() => setLightboxIndex((prev) => (prev < lightboxImages.length - 1 ? prev + 1 : 0))}
      />
    </div>
  );
}

