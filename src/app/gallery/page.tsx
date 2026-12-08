"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Filter, Image as ImageIcon, Eye, Play, Film, SlidersHorizontal } from "lucide-react";
import { useData } from "@/context/DataContext";
import SectionHeader from "@/components/common/SectionHeader";
import Lightbox from "@/components/common/Lightbox";
import ScrollReveal from "@/components/common/ScrollReveal";
import HeroCircularGallery from "@/components/common/HeroCircularGallery";
import GlowingEdgeCard from "@/components/common/GlowingEdgeCard";
import { GalleryItem } from "@/types";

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
  const [photoGrade, setPhotoGrade] = useState<"vivid" | "natural" | "blueprint">("vivid");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const filteredItems = selectedCategory === "All"
    ? gallery
    : gallery.filter((item) => item.category === selectedCategory);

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
    caption: `${item.caption} â€¢ [Category: ${item.category}]`,
  }));

  return (
    <div className="min-h-screen bg-transparent py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* HEADER */}
        <div className="border-b border-[#273449] pb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold font-tech uppercase tracking-widest bg-[#E91E79]/15 text-[#E91E79] border border-[#E91E79]/30">
              MEDIA REPOSITORY
            </span>
            <span className="text-xs font-mono text-[#7E8B9F]">
              TEAM 11 CM SHRI â€¢ NRL 2026
            </span>
          </div>

          <h1 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white uppercase tracking-tight">
            PHOTO & VIDEO <span className="text-[#E91E79]">GALLERY</span>
          </h1>
          <p className="mt-2 text-base text-[#168CFF] font-tech tracking-wider font-semibold">
            Visual Archive: Competition Moments, Robot Hardware, and Team Memories.
          </p>
          <p className="mt-4 text-sm sm:text-base text-[#B8C1D1] max-w-3xl leading-relaxed">
            Browse our collection of authentic competition photographs, award presentations, robot assembly snapshots, and team spirit from the National Robotics League 2026 season.
          </p>

          {/* FILTER PILLS & PHOTO ENHANCEMENT CONTROLS */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mt-8 pt-4 border-t border-[#273449]/70">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-heading font-bold uppercase tracking-wider transition-colors border ${
                      isSelected
                        ? "bg-[#E91E79] text-white border-[#E91E79]"
                        : "spatial-pill text-[#B8C1D1] hover:border-white hover:text-white"
                    }`}
                  >
                    {cat}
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
                ({filteredItems.length} items)
              </span>
            </div>
          </div>
        </div>

        {/* INTERACTIVE 3D CIRCULAR GALLERY SHOWCASE */}
        <HeroCircularGallery />

        {/* GALLERY GRID */}
        {filteredItems.length === 0 ? (
          <div className="bg-[#101827] border border-[#273449] rounded-lg p-12 text-center text-xs text-[#7E8B9F]">
            No media items found in category &ldquo;{selectedCategory}&rdquo;. Select &ldquo;All&rdquo; or another category above.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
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

