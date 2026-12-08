"use client";

import React, { useState, useEffect, useRef } from "react";

interface TextDecoderProps {
  text: string;
  className?: string;
  scrambleSpeed?: number; // ms per frame
  triggerOnScroll?: boolean;
}

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";

export default function TextDecoder({
  text,
  className = "",
  scrambleSpeed = 30,
  triggerOnScroll = true,
}: TextDecoderProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isDecoding, setIsDecoding] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);
  const hasDecodedRef = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startDecode = () => {
    if (isDecoding) return;
    if (intervalRef.current) clearInterval(intervalRef.current);
    setIsDecoding(true);
    let iteration = 0;

    intervalRef.current = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration) {
              return text[index];
            }
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        setIsDecoding(false);
        hasDecodedRef.current = true;
      }

      iteration += 1 / 2;
    }, scrambleSpeed);
  };

  useEffect(() => {
    if (!triggerOnScroll || typeof window === "undefined" || !("IntersectionObserver" in window)) {
      startDecode();
      return () => {
        if (intervalRef.current) clearInterval(intervalRef.current);
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasDecodedRef.current) {
          startDecode();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span
      ref={containerRef}
      onMouseEnter={startDecode}
      className={`font-mono transition-colors duration-200 cursor-default ${className}`}
      title="Hover to decode"
    >
      {displayText}
    </span>
  );
}
