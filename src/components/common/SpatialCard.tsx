"use client";

import React, { useRef } from "react";

interface SpatialCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number; // max tilt degrees
  onClick?: () => void;
}

/**
 * Lightweight GPU-composited Spatial UI card with subtle 3D perspective tilt
 * and crisp specular top-left border highlight (no neon glow, zero lag).
 */
export default function SpatialCard({
  children,
  className = "",
  intensity = 5,
  onClick,
}: SpatialCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = (x * intensity * 2).toFixed(2);
    const rotateX = (-y * intensity * 2).toFixed(2);
    el.style.transform = `perspective(950px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, -3px, 0)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "perspective(950px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)";
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`spatial-panel rounded-xl will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
