"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import AnimatedText from "@/components/common/AnimatedText";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  accent?: "magenta" | "blue";
  centered?: boolean;
  className?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  badge,
  accent = "magenta",
  centered = false,
  className,
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const accentBarColor = accent === "magenta" ? "bg-[#E91E79]" : "bg-[#168CFF]";
  const badgeBorderColor =
    accent === "magenta"
      ? "border-[#E91E79]/40 text-[#E91E79] bg-[#E91E79]/10"
      : "border-[#168CFF]/40 text-[#168CFF] bg-[#168CFF]/10";

  return (
    <div
      className={cn(
        "space-y-2.5 mb-8 md:mb-12",
        centered && "text-center flex flex-col items-center",
        className
      )}
    >
      {badge && (
        <motion.span
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider font-tech uppercase border mb-1",
            badgeBorderColor
          )}
        >
          {badge}
        </motion.span>
      )}

      <div className={cn("flex items-center gap-3", centered && "justify-center")}>
        <motion.div
          initial={prefersReducedMotion ? undefined : { scaleY: 0, opacity: 0 }}
          whileInView={{ scaleY: 1, opacity: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className={cn("w-1.5 h-7 rounded-sm flex-shrink-0 origin-top", accentBarColor)}
        />
        <AnimatedText
          as="h2"
          text={title}
          triggerOnScroll
          variant="rise"
          staggerMs={45}
          className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl tracking-wide text-white uppercase"
        />
      </div>

      <motion.div
        initial={prefersReducedMotion ? undefined : { scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "h-[2px] w-20 rounded-full gradient-accent-bar",
          centered ? "origin-center" : "origin-left"
        )}
      />

      {subtitle && (
        <motion.p
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "text-sm sm:text-base text-[#B8C1D1] max-w-2xl leading-relaxed",
            centered && "mx-auto"
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
