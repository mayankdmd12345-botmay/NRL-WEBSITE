"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  X,
  Compass,
  ArrowUp,
  Home,
  Users,
  FileText,
  Box,
  Trophy,
  Image as ImageIcon,
  Mail,
  Palette,
} from "lucide-react";
import { siteImages } from "@/data/siteImages";
import { useTheme } from "@/context/ThemeContext";

const PET_NAV_LINKS = [
  { label: "Home", href: "/", icon: Home },
  { label: "Team", href: "/team-portfolio", icon: Users },
  { label: "Engineering", href: "/engineering-portfolio", icon: FileText },
  { label: "Robot", href: "/our-robot", icon: Box },
  { label: "Awards", href: "/achievements", icon: Trophy },
  { label: "Gallery", href: "/gallery", icon: ImageIcon },
  { label: "Contact", href: "/contact", icon: Mail },
];

/**
 * Interactive Unit 297 Logo Pet & Website Navigation Assistant.
 * Clicking opens a quick spatial navigation hub + scroll-to-top + theme switcher.
 */
export default function InteractiveLogoPet() {
  const pathname = usePathname();
  const { theme, cycleTheme } = useTheme();
  const [navOpen, setNavOpen] = useState(false);
  const [isHopping, setIsHopping] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const petRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!petRef.current) return;
      const rect = petRef.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 300));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 300));
      setTilt({ x: dx * 6, y: dy * 6 });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const handlePetClick = () => {
    setNavOpen((prev) => !prev);
    setIsHopping(true);
    window.setTimeout(() => setIsHopping(false), 320);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => {
          setMinimized(false);
          setNavOpen(true);
        }}
        className="fixed bottom-4 left-4 z-40 spatial-pill px-3 py-2 rounded-full flex items-center gap-2 text-xs font-mono hover:border-[#E91E79] transition-colors"
        aria-label="Open Unit 297 Navigation Pet"
      >
        <div className="relative w-5 h-5 rounded-full overflow-hidden">
          <Image src={siteImages.logo.main} alt="Unit 297" fill sizes="20px" className="object-cover" />
        </div>
        <span>NAV 297</span>
      </button>
    );
  }

  return (
    <div
      ref={petRef}
      className="fixed bottom-3 left-3 sm:bottom-4 sm:left-4 z-40 flex flex-col items-start gap-2 select-none"
    >
      {/* Navigation Assistant Popover */}
      {navOpen && (
        <div className="spatial-panel rounded-2xl p-3.5 w-64 space-y-3 shadow-2xl border border-[#8B5CF6]/35">
          <div className="flex items-center justify-between border-b border-[#273449]/60 pb-2">
            <div className="flex items-center gap-1.5 text-xs font-tech font-bold uppercase tracking-wider text-[#E91E79]">
              <Compass className="w-3.5 h-3.5 text-[#168CFF]" />
              <span>UNIT 297 NAVIGATOR</span>
            </div>
            <button
              type="button"
              onClick={() => setNavOpen(false)}
              className="p-1 rounded-full text-[#7E8B9F] hover:text-white transition-colors"
              aria-label="Close navigator"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {PET_NAV_LINKS.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setNavOpen(false)}
                  className={`flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-[11px] font-mono transition-colors border ${
                    isActive
                      ? "bg-gradient-to-r from-[#E91E79] to-[#168CFF] text-white border-transparent font-bold"
                      : "bg-[#0A0F1E]/75 border-[#273449]/60 text-[#B8C1D1] hover:text-white hover:border-[#168CFF]/60"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                  <span className="truncate">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 pt-1 border-t border-[#273449]/60">
            <button
              type="button"
              onClick={scrollToTop}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg spatial-pill text-[11px] font-mono hover:border-[#168CFF] transition-colors"
            >
              <ArrowUp className="w-3 h-3 text-[#168CFF]" />
              <span>Top</span>
            </button>
            <button
              type="button"
              onClick={cycleTheme}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg spatial-pill text-[11px] font-mono hover:border-[#E91E79] transition-colors capitalize"
            >
              <Palette className="w-3 h-3 text-[#E91E79]" />
              <span>{theme}</span>
            </button>
          </div>
        </div>
      )}

      {/* Interactive Logo Pet Avatar */}
      <div className="flex items-end gap-1.5">
        <button
          type="button"
          onClick={handlePetClick}
          style={{
            transform: `translate3d(${tilt.x}px, ${isHopping ? -10 : tilt.y}px, 0) scale(${isHopping ? 1.08 : 1})`,
          }}
          className="relative w-11 h-11 sm:w-14 sm:h-14 rounded-full border-2 border-[#E91E79] bg-[#080D19] p-0.5 transition-transform duration-200 cursor-pointer shadow-xl hover:border-[#168CFF] focus:outline-none"
          aria-label="Toggle Unit 297 Website Navigator"
          title="Click Unit 297 to navigate the website"
        >
          <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-1 h-2 bg-[#168CFF] rounded-full" />
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#E91E79]" />

          <div className="relative w-full h-full rounded-full overflow-hidden">
            <Image
              src={siteImages.logo.main}
              alt="Team 11 CM SHRI Navigation Pet"
              fill
              sizes="56px"
              className="object-cover"
            />
          </div>

          <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#080D19]" />
        </button>

        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={handlePetClick}
            className="spatial-pill px-2 py-1 rounded-full text-[10px] font-mono flex items-center gap-1 hover:border-[#168CFF] transition-colors"
            aria-label="Open quick navigation"
          >
            <Compass className="w-3 h-3 text-[#168CFF]" />
            <span>{navOpen ? "HIDE" : "NAV"}</span>
          </button>
          <button
            type="button"
            onClick={() => setMinimized(true)}
            className="w-6 h-6 rounded-full spatial-pill flex items-center justify-center text-[#7E8B9F] hover:text-white self-start"
            aria-label="Minimize pet"
            title="Minimize pet"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
