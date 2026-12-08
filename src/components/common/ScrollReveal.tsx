"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  animation?:
    | "fade-up"
    | "fade-down"
    | "fade-left"
    | "fade-right"
    | "zoom-in"
    | "flip-up"
    | "blur-in"
    | "fade";
  delay?: number; // milliseconds
  duration?: number; // milliseconds
  threshold?: number;
  once?: boolean;
}

export default function ScrollReveal({
  children,
  className = "",
  animation = "fade-up",
  delay = 0,
  duration = 520,
  once = true,
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const getInitial = () => {
    switch (animation) {
      case "fade-down":
        return { opacity: 0, y: -26 };
      case "fade-left":
        return { opacity: 0, x: 32 };
      case "fade-right":
        return { opacity: 0, x: -32 };
      case "zoom-in":
        return { opacity: 0, scale: 0.93 };
      case "flip-up":
        return { opacity: 0, y: 26, rotateX: 8, scale: 0.97 };
      case "blur-in":
        return { opacity: 0, y: 14, filter: "blur(8px)" };
      case "fade":
        return { opacity: 0 };
      case "fade-up":
      default:
        return { opacity: 0, y: 28 };
    }
  };

  const target = {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotateX: 0,
    filter: "blur(0px)",
  };

  const durSeconds = Math.max(0.28, Math.min(duration, 900) / 1000);
  const delaySeconds = Math.max(0, delay / 1000);

  return (
    <motion.div
      className={className}
      style={animation === "flip-up" ? { perspective: 1000 } : undefined}
      initial={getInitial()}
      whileInView={target}
      viewport={{ once, amount: "some" }}
      transition={{
        duration: durSeconds,
        delay: delaySeconds,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
