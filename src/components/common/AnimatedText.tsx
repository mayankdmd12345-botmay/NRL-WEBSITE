"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  staggerMs?: number;
  baseDelayMs?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  variant?: "rise" | "blur" | "wave" | "char";
  triggerOnScroll?: boolean;
  highlightText?: string;
  highlightClassName?: string;
}

/**
 * GPU-composited kinetic word & character animation supporting scroll reveals and immediate hero mount.
 */
export default function AnimatedText({
  text,
  className = "",
  staggerMs = 45,
  baseDelayMs = 0,
  as: Tag = "span",
  variant = "rise",
  triggerOnScroll = false,
  highlightText,
  highlightClassName = "type-kinetic-gradient",
}: AnimatedTextProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <Tag className={className}>
        {text}
        {highlightText ? (
          <>
            {" "}
            <span className={highlightClassName}>{highlightText}</span>
          </>
        ) : null}
      </Tag>
    );
  }

  const MotionTag = motion[Tag];

  if (variant === "char") {
    const chars = Array.from(text);
    return (
      <MotionTag
        className={`inline-block ${className}`}
        initial="hidden"
        {...(triggerOnScroll
          ? { whileInView: "visible", viewport: { once: true, amount: "some" } }
          : { animate: "visible" })}
      >
        {chars.map((ch, idx) => (
          <motion.span
            key={`${ch}-${idx}`}
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: 14, rotateX: 35 },
              visible: {
                opacity: 1,
                y: 0,
                rotateX: 0,
                transition: {
                  duration: 0.38,
                  delay: (baseDelayMs + idx * Math.min(staggerMs, 28)) / 1000,
                  ease: [0.16, 1, 0.3, 1],
                },
              },
            }}
          >
            {ch === " " ? "\u00A0" : ch}
          </motion.span>
        ))}
        {highlightText && (
          <>
            {" "}
            <motion.span
              className={`inline-block ${highlightClassName}`}
              variants={{
                hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
                visible: {
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                  transition: {
                    duration: 0.48,
                    delay: (baseDelayMs + chars.length * Math.min(staggerMs, 28) + 40) / 1000,
                    ease: [0.16, 1, 0.3, 1],
                  },
                },
              }}
            >
              {highlightText}
            </motion.span>
          </>
        )}
      </MotionTag>
    );
  }

  const words = text.split(" ").filter(Boolean);

  const getWordHidden = (idx: number) => {
    if (variant === "blur") {
      return { opacity: 0, y: 16, filter: "blur(8px)" };
    }
    if (variant === "wave") {
      return { opacity: 0, y: idx % 2 === 0 ? 18 : -14, scale: 0.94 };
    }
    return { opacity: 0, y: 20 };
  };

  const wordVisible = {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
  };

  return (
    <MotionTag
      className={className}
      initial="hidden"
      {...(triggerOnScroll
        ? { whileInView: "visible", viewport: { once: true, amount: "some" } }
        : { animate: "visible" })}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0"
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: getWordHidden(idx),
              visible: {
                ...wordVisible,
                transition: {
                  duration: 0.5,
                  delay: (baseDelayMs + idx * staggerMs) / 1000,
                  ease: [0.16, 1, 0.3, 1],
                },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
      {highlightText && (
        <span className="inline-block overflow-hidden align-bottom ml-[0.26em]">
          <motion.span
            className={`inline-block ${highlightClassName}`}
            variants={{
              hidden: { opacity: 0, y: 22, filter: "blur(6px)" },
              visible: {
                ...wordVisible,
                transition: {
                  duration: 0.55,
                  delay: (baseDelayMs + words.length * staggerMs + 40) / 1000,
                  ease: [0.16, 1, 0.3, 1],
                },
              },
            }}
          >
            {highlightText}
          </motion.span>
        </span>
      )}
    </MotionTag>
  );
}
