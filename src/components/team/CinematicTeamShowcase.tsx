"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, User } from "lucide-react";
import { useData } from "@/context/DataContext";
import { teamMemberPhotos } from "@/data/teamMemberPhotos";

export default function CinematicTeamShowcase() {
  const { teamMembers } = useData();
  const prefersReducedMotion = useReducedMotion();

  // Preserve exact existing member order from data (1..10)
  const members = useMemo(
    () => [...teamMembers].sort((a, b) => a.order - b.order),
    [teamMembers]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});
  const thumbnailRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const total = members.length;
  const safeIndex = total > 0 ? ((activeIndex % total) + total) % total : 0;
  const activeMember = members[safeIndex];

  const selectIndex = useCallback(
    (nextIdx: number, dir?: 1 | -1) => {
      if (total <= 1) return;
      const wrapped = ((nextIdx % total) + total) % total;
      if (wrapped === safeIndex) return;
      setDirection(dir ?? (wrapped > safeIndex ? 1 : -1));
      setActiveIndex(wrapped);
    },
    [safeIndex, total]
  );

  const handleNext = useCallback(() => {
    selectIndex(safeIndex + 1, 1);
  }, [safeIndex, selectIndex]);

  const handlePrev = useCallback(() => {
    selectIndex(safeIndex - 1, -1);
  }, [safeIndex, selectIndex]);

  // Auto-scroll active thumbnail smoothly into view inside horizontal strip
  useEffect(() => {
    const el = thumbnailRefs.current[safeIndex];
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [safeIndex, prefersReducedMotion]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    }
  };

  if (!activeMember) return null;

  const getUploadedPhoto = (memberId: string): string | null => {
    if (failedPhotos[memberId]) return null;
    const path = teamMemberPhotos[memberId];
    return path && path.trim().length > 0 ? path : null;
  };

  const activePhotoSrc = getUploadedPhoto(activeMember.id);

  return (
    <section
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Management & Leadership Team Showcase"
      className="corporate-light-surface relative w-full rounded-[24px] sm:rounded-[32px] border border-[#DCE4F0] shadow-[0_24px_60px_-24px_rgba(15,23,42,0.18)] overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/40"
      style={{
        background: "linear-gradient(180deg, #F7F9FC 0%, #EDF2F8 100%)",
      }}
    >
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="px-4 sm:px-8 lg:px-14 pt-10 pb-8 sm:pt-14 sm:pb-10 space-y-10"
      >
        {/* ── PART A: MAIN PROFILE DISPLAY AREA WITH MINIMAL ARROWS ────────── */}
        <div className="relative flex items-center gap-1.5 sm:gap-6">
          {/* Minimal Previous Arrow (Left) */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous team member"
            className="flex-shrink-0 w-9 h-9 sm:w-12 sm:h-12 rounded-full border border-[#CBD5E1] bg-white/85 hover:bg-white text-[#334155] hover:text-[#0F172A] hover:border-[#0F172A]/40 flex items-center justify-center transition-all duration-200 shadow-sm active:scale-95"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Center Two-Column Profile Content */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-w-0">
            {/* LEFT SIDE: Name, Designation, Thin Divider & Biography */}
            <div className="lg:col-span-7 order-2 lg:order-1 min-h-[220px] flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`profile-text-${activeMember.id}`}
                  initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-4"
                >
                  {/* Subtle Member Position Indicator */}
                  <motion.div
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#64748B]"
                  >
                    LEADERSHIP & TEAM • {String(safeIndex + 1).padStart(2, "0")} /{" "}
                    {String(total).padStart(2, "0")}
                  </motion.div>

                  {/* Selected Member Full Existing Name */}
                  <motion.h3
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                    className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#0F172A] tracking-tight leading-tight"
                  >
                    {activeMember.name}
                  </motion.h3>

                  {/* Exact Existing Designation Directly Below Name */}
                  <motion.p
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.36, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                    className="font-body font-semibold text-sm sm:text-base uppercase tracking-[0.14em] text-[#1E3A8A]"
                  >
                    {activeMember.role}
                  </motion.p>

                  {/* Thin Corporate Horizontal Divider */}
                  <div className="w-16 h-[1px] bg-[#CBD5E1]" />

                  {/* Exact Existing Biography with Slight Delay */}
                  <motion.p
                    initial={prefersReducedMotion ? {} : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="font-body text-sm sm:text-base text-[#475569] leading-relaxed max-w-xl"
                  >
                    {activeMember.bio}
                  </motion.p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* RIGHT SIDE: Large Portrait Photo Placeholder (Container #1 of 11) */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
              <div className="w-full max-w-[320px] sm:max-w-[360px] aspect-[3/4] relative rounded-2xl overflow-hidden bg-[#E4EBF4] border border-[#CBD5E1]/80 shadow-[0_18px_40px_-20px_rgba(15,23,42,0.22)]">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`portrait-${activeMember.id}`}
                    custom={direction}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: direction > 0 ? 22 : -22 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: direction > 0 ? -22 : 22 }
                    }
                    transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-full h-full flex flex-col items-center justify-center"
                  >
                    {activePhotoSrc ? (
                      <Image
                        src={activePhotoSrc}
                        alt={`${activeMember.name} — ${activeMember.role}`}
                        fill
                        sizes="(max-width: 768px) 320px, 360px"
                        priority={safeIndex === 0}
                        onError={() =>
                          setFailedPhotos((prev) => ({
                            ...prev,
                            [activeMember.id]: true,
                          }))
                        }
                        className="object-cover object-center"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-center px-6 space-y-3 select-none">
                        <div className="w-20 h-20 rounded-full bg-[#D7E0EC] border border-[#C2CEDE] flex items-center justify-center text-[#64748B]">
                          <User className="w-9 h-9 stroke-[1.5]" />
                        </div>
                        <div className="space-y-1">
                          <span className="block font-heading font-bold text-sm text-[#334155]">
                            {activeMember.name}
                          </span>
                          <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
                            Portrait Placeholder • {activeMember.id}
                          </span>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Minimal Next Arrow (Right) */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next team member"
            className="flex-shrink-0 w-9 h-9 sm:w-12 sm:h-12 rounded-full border border-[#CBD5E1] bg-white/85 hover:bg-white text-[#334155] hover:text-[#0F172A] hover:border-[#0F172A]/40 flex items-center justify-center transition-all duration-200 shadow-sm active:scale-95"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* ── PART B: BOTTOM HORIZONTAL TEAM NAVIGATION (ALL 10 MEMBERS) ───── */}
        <div className="pt-7 border-t border-[#D6DFEC]">
          <div
            role="tablist"
            aria-label="Select team member"
            className="flex items-start gap-4 sm:gap-5 overflow-x-auto pb-2 px-1"
          >
            {members.map((member, idx) => {
              const isActive = idx === safeIndex;
              const thumbSrc = getUploadedPhoto(member.id);

              return (
                <button
                  key={member.id}
                  ref={(el) => {
                    thumbnailRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`View ${member.name}, ${member.role}`}
                  onClick={() => selectIndex(idx)}
                  className={`group flex flex-col items-center text-center min-w-[92px] sm:min-w-[104px] flex-1 transition-all duration-200 focus:outline-none ${
                    isActive
                      ? "opacity-100"
                      : "opacity-65 hover:opacity-100 hover:scale-[1.03]"
                  }`}
                >
                  {/* Circular Photo Placeholder (10 small circular containers) */}
                  <div
                    className={`relative rounded-full overflow-hidden flex items-center justify-center transition-all duration-200 bg-[#E2E8F0] ${
                      isActive
                        ? "w-16 h-16 sm:w-[70px] sm:h-[70px] ring-2 ring-[#0F172A] ring-offset-2 ring-offset-[#F2F5FA] scale-105 shadow-md"
                        : "w-14 h-14 sm:w-16 sm:h-16 border border-[#CBD5E1] group-hover:border-[#64748B]"
                    }`}
                  >
                    {thumbSrc ? (
                      <Image
                        src={thumbSrc}
                        alt={member.name}
                        fill
                        sizes="72px"
                        loading="lazy"
                        onError={() =>
                          setFailedPhotos((prev) => ({
                            ...prev,
                            [member.id]: true,
                          }))
                        }
                        className="object-cover object-[50%_28%]"
                      />
                    ) : (
                      <User
                        className={`transition-colors stroke-[1.5] ${
                          isActive
                            ? "w-6 h-6 text-[#0F172A]"
                            : "w-5 h-5 text-[#64748B] group-hover:text-[#334155]"
                        }`}
                      />
                    )}
                  </div>

                  {/* Member Name & Designation */}
                  <span
                    className={`mt-2.5 text-xs sm:text-sm font-heading transition-colors leading-snug ${
                      isActive
                        ? "font-bold text-[#0F172A]"
                        : "font-semibold text-[#334155]"
                    }`}
                  >
                    {member.name}
                  </span>
                  <span className="mt-0.5 text-[10px] sm:text-[11px] font-body text-[#64748B] leading-tight line-clamp-1">
                    {member.role}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
