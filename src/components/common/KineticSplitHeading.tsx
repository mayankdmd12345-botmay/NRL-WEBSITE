"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface KineticSplitHeadingProps {
  prefix?: string;
  highlight?: string;
  outline?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  fontVariant?: "hkg" | "tanker" | "display" | "heading";
  showUnderline?: boolean;
}

export default function KineticSplitHeading({
  prefix,
  highlight,
  outline,
  as = "h2",
  className = "",
  fontVariant = "heading",
  showUnderline = false,
}: KineticSplitHeadingProps) {
  const prefersReducedMotion = useReducedMotion();

  const fontClass =
    fontVariant === "hkg"
      ? "font-hkg-wide font-black"
      : fontVariant === "tanker"
      ? "font-tanker"
      : fontVariant === "display"
      ? "font-display font-bold"
      : "font-heading font-black";

  const words = (prefix || "").trim().split(/\s+/).filter(Boolean);
  const Tag = motion[as];

  return (
    <div className="inline-block">
      <Tag
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
        className={`${fontClass} uppercase tracking-wide ${className}`}
      >
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-block mr-[0.26em] text-white"
          >
            {word}
          </span>
        ))}

        {highlight && (
          <span className="inline-block type-kinetic-gradient mr-[0.22em]">
            {highlight}
          </span>
        )}

        {outline && (
          <span className="inline-block type-display-outline">
            {outline}
          </span>
        )}
      </Tag>

      {showUnderline && (
        <motion.div
          initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="h-[3px] w-24 mt-2 rounded-full gradient-accent-bar origin-left"
        />
      )}
    </div>
  );
}
