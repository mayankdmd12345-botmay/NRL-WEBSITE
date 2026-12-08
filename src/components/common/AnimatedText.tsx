"use client";

import React from "react";

interface AnimatedTextProps {
  text: string;
  className?: string;
  staggerMs?: number;
  baseDelayMs?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}

/**
 * GPU-composited kinetic word-by-word rise animation.
 */
export default function AnimatedText({
  text,
  className = "",
  staggerMs = 55,
  baseDelayMs = 0,
  as: Tag = "span",
}: AnimatedTextProps) {
  const words = text.split(" ");

  return (
    <Tag className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="animate-word-rise mr-[0.26em] last:mr-0"
          style={{ animationDelay: `${baseDelayMs + idx * staggerMs}ms` }}
        >
          {word}
        </span>
      ))}
    </Tag>
  );
}
