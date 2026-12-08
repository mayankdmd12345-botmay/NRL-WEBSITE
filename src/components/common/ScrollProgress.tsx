"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (windowHeight > 0) {
        setProgress(Math.min(1, Math.max(0, totalScroll / windowHeight)));
      }
      setShowTop(totalScroll > 360);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const radius = 17;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <>
      <div className="fixed top-0 left-0 right-0 h-[3px] z-[9999] pointer-events-none bg-[#273449]/30">
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-[#168CFF] via-[#A855F7] to-[#E91E79] will-change-transform relative"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Floating Scroll-to-Top Ring Indicator */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            initial={{ opacity: 0, scale: 0.75, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-5 right-5 z-40 w-11 h-11 rounded-full bg-[#0A0F1E]/90 border border-[#8B5CF6]/40 hover:border-[#E91E79] text-white flex items-center justify-center shadow-lg backdrop-blur-md group transition-colors"
          >
            <svg
              viewBox="0 0 40 40"
              className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
              aria-hidden="true"
            >
              <circle
                cx="20"
                cy="20"
                r={radius}
                fill="none"
                stroke="rgba(139, 92, 246, 0.22)"
                strokeWidth="2.5"
              />
              <circle
                cx="20"
                cy="20"
                r={radius}
                fill="none"
                stroke="url(#scrollRingGrad)"
                strokeWidth="2.5"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="scrollRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#E91E79" />
                  <stop offset="100%" stopColor="#168CFF" />
                </linearGradient>
              </defs>
            </svg>
            <ArrowUp className="w-4 h-4 relative z-10 text-white group-hover:-translate-y-0.5 transition-transform" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
