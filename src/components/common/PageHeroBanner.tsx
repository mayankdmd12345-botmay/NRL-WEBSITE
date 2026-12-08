"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import AnimatedText from "@/components/common/AnimatedText";
import TextDecoder from "@/components/common/TextDecoder";
import AnimatedCounter from "@/components/common/AnimatedCounter";

export interface HeroMetric {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  accent?: "magenta" | "blue" | "violet" | "emerald";
}

interface PageHeroBannerProps {
  badge: string;
  telemetryTag: string;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  description: string;
  accent?: "magenta" | "blue";
  metrics?: HeroMetric[];
  children?: React.ReactNode;
}

export default function PageHeroBanner({
  badge,
  telemetryTag,
  titlePrefix,
  titleHighlight,
  subtitle,
  description,
  accent = "magenta",
  metrics,
  children,
}: PageHeroBannerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 50, y: 35, active: false });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const gridParallaxY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  const badgeStyle =
    accent === "magenta"
      ? "bg-[#E91E79]/15 text-[#E91E79] border-[#E91E79]/35"
      : "bg-[#168CFF]/15 text-[#168CFF] border-[#168CFF]/35";

  const subtitleColor = accent === "magenta" ? "text-[#168CFF]" : "text-[#E91E79]";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    setPointer({ x, y, active: true });
  };

  const accentHex = (a?: HeroMetric["accent"]) => {
    if (a === "blue") return "#168CFF";
    if (a === "violet") return "#8B5CF6";
    if (a === "emerald") return "#10B981";
    return "#E91E79";
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPointer((p) => ({ ...p, active: false }))}
      className="spatial-panel relative rounded-2xl p-6 sm:p-8 lg:p-10 overflow-hidden border border-[#8B5CF6]/25"
    >
      {/* Top gradient sweep bar */}
      <div className="absolute top-0 left-0 right-0 h-1 gradient-accent-bar opacity-90" />

      {/* Subtle scroll-parallax blueprint grid */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: gridParallaxY }}
        className="absolute inset-0 spatial-grid-bg opacity-55 pointer-events-none"
        aria-hidden="true"
      />

      {/* Pointer-following holographic spotlight */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: pointer.active ? 1 : 0.45,
          background: `radial-gradient(480px circle at ${pointer.x}% ${pointer.y}%, ${
            accent === "magenta" ? "rgba(233, 30, 121, 0.14)" : "rgba(22, 140, 255, 0.14)"
          }, transparent 68%)`,
        }}
        aria-hidden="true"
      />

      {/* Subtle corner HUD brackets */}
      <span className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#E91E79]/50 rounded-tl" />
      <span className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-[#168CFF]/50 rounded-tr" />
      <span className="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-[#168CFF]/50 rounded-bl" />
      <span className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#E91E79]/50 rounded-br" />

      <div className="relative z-10 space-y-5">
        <div className="flex flex-wrap items-center gap-2.5">
          <motion.span
            initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className={`px-3 py-1 rounded-full text-xs font-bold font-tech uppercase tracking-widest border ${badgeStyle}`}
          >
            {badge}
          </motion.span>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#7E8B9F]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <TextDecoder text={telemetryTag} triggerOnScroll={false} scrambleSpeed={24} />
          </span>
        </div>

        <AnimatedText
          as="h1"
          text={titlePrefix}
          highlightText={titleHighlight}
          variant="blur"
          staggerMs={55}
          className="font-hkg-wide font-black text-3xl sm:text-4xl lg:text-5xl text-white uppercase tracking-tight leading-tight"
        />

        <motion.p
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className={`text-base sm:text-lg font-tech tracking-wider font-semibold ${subtitleColor}`}
        >
          {subtitle}
        </motion.p>

        <motion.p
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base text-[#B8C1D1] max-w-3xl leading-relaxed"
        >
          {description}
        </motion.p>

        {metrics && metrics.length > 0 && (
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2"
          >
            {metrics.map((m) => (
              <div
                key={m.label}
                className="bg-[#080D19]/80 border border-[#273449] rounded-xl px-4 py-3 flex flex-col justify-between"
              >
                <span
                  className="font-heading font-black text-xl sm:text-2xl tracking-tight"
                  style={{ color: accentHex(m.accent) }}
                >
                  <AnimatedCounter value={m.value} prefix={m.prefix} suffix={m.suffix} />
                </span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#7E8B9F] mt-0.5">
                  {m.label}
                </span>
              </div>
            ))}
          </motion.div>
        )}

        {children && <div className="pt-2">{children}</div>}
      </div>
    </div>
  );
}
