"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Home,
  Compass,
  Box,
  Image as ImageIcon,
  Mail,
  RotateCcw,
  Radio,
} from "lucide-react";
import { siteImages } from "@/data/siteImages";
import GlowingEdgeCard from "@/components/common/GlowingEdgeCard";

const EXPRESSIONS = [
  { eyes: "> ^ <", status: "WAYPOINT LOST — REROUTING" },
  { eyes: "?   ?", status: "SCANNING NRL SECTOR 297..." },
  { eyes: "-   -", status: "TELEMETRY SIGNAL WEAK" },
  { eyes: "◠   ◠", status: "READY TO RETURN HOME!" },
];

export default function NotFound() {
  const router = useRouter();
  const [exprIndex, setExprIndex] = useState(0);

  const currentExpr = EXPRESSIONS[exprIndex];

  const cycleBot = () => {
    setExprIndex((prev) => (prev + 1) % EXPRESSIONS.length);
  };

  return (
    <div className="min-h-[82vh] flex items-center justify-center bg-transparent px-4 py-12 md:py-16 relative overflow-hidden">
      <GlowingEdgeCard className="max-w-3xl w-full rounded-[28px]" innerClassName="p-6 sm:p-10 relative">
        {/* Top gradient bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 gradient-accent-bar" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive Unit 297 Lost Bot */}
          <div className="md:col-span-5 flex flex-col items-center text-center space-y-4">
            <button
              type="button"
              onClick={cycleBot}
              className="group relative focus:outline-none"
              aria-label="Interact with Unit 297 Bot"
              title="Click Unit 297 Bot"
            >
              {/* Orbiting radar rings */}
              <div className="relative w-44 h-44 flex items-center justify-center">
                <svg
                  viewBox="0 0 180 180"
                  className="w-full h-full animate-spin"
                  style={{ animationDuration: "22s" }}
                >
                  <defs>
                    <linearGradient id="notFoundGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#E91E79" />
                      <stop offset="50%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#168CFF" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="90"
                    cy="90"
                    r="82"
                    fill="none"
                    stroke="url(#notFoundGrad)"
                    strokeWidth="2"
                    strokeDasharray="16 10 4 10"
                    opacity="0.7"
                  />
                  <circle
                    cx="90"
                    cy="90"
                    r="66"
                    fill="none"
                    stroke="#168CFF"
                    strokeWidth="1.2"
                    strokeDasharray="6 8"
                    opacity="0.45"
                  />
                </svg>

                {/* Center TechMech-inspired Bot Head */}
                <div className="absolute inset-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                  <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-[#E91E79] via-[#8B5CF6] to-[#168CFF] p-[2px] shadow-xl">
                    <div className="w-full h-full rounded-[14px] bg-[#0A0F1E] flex flex-col items-center justify-center gap-1.5 px-2">
                      <span className="font-mono font-black text-xl tracking-widest text-white select-none">
                        {currentExpr.eyes}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-[#E91E79]" />
                        <span className="text-[9px] font-mono text-[#B8C1D1] uppercase tracking-widest">
                          UNIT 297
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={cycleBot}
              className="spatial-pill inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono text-[#B8C1D1] hover:text-white hover:border-[#E91E79] transition-colors"
            >
              <Radio className="w-3 h-3 text-[#E91E79]" />
              <span>{currentExpr.status}</span>
            </button>
          </div>

          {/* Right: 404 Telemetry Readout & Recovery Navigation */}
          <div className="md:col-span-7 space-y-5 text-center md:text-left">
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
              <div className="relative w-6 h-6 rounded-full overflow-hidden border border-[#273449]">
                <Image
                  src={siteImages.logo.main}
                  alt="TEAM 11 CM SHRI"
                  fill
                  sizes="24px"
                  className="object-cover"
                />
              </div>
              <span className="px-3 py-1 rounded-full text-[11px] font-tech font-bold uppercase tracking-widest bg-[#E91E79]/15 text-[#E91E79] border border-[#E91E79]/30">
                ERROR 404 • ROUTE NOT FOUND
              </span>
            </div>

            <div>
              <div className="font-heading font-black text-6xl sm:text-7xl leading-none tracking-tighter gradient-text-brand">
                404
              </div>
              <h1 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mt-2">
                WAYPOINT OUT OF BOUNDS
              </h1>
              <p className="text-sm text-[#B8C1D1] leading-relaxed mt-2">
                The autonomous path you requested doesn&apos;t exist in the{" "}
                <span className="text-white font-semibold">TEAM 11 CM SHRI</span> navigation matrix. Select a verified destination below to get back on track.
              </p>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-1">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-[#E91E79] via-[#8B5CF6] to-[#168CFF] hover:opacity-95 text-white font-heading font-bold text-xs uppercase tracking-wider transition-transform duration-200 hover:-translate-y-0.5"
              >
                <Home className="w-4 h-4" />
                <span>Return to Base</span>
              </Link>

              <button
                type="button"
                onClick={() => router.back()}
                className="spatial-pill inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg hover:border-[#168CFF] text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-[#168CFF]" />
                <span>Previous Page</span>
              </button>
            </div>

            {/* Quick Sector Links */}
            <div className="pt-4 border-t border-[#273449]/70">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#7E8B9F] mb-2.5 flex items-center justify-center md:justify-start gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#168CFF]" />
                <span>VERIFIED SECTORS</span>
              </div>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
                <Link
                  href="/our-robot"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0A0F1E]/80 border border-[#273449] hover:border-[#168CFF] text-xs font-mono text-[#B8C1D1] hover:text-white transition-colors"
                >
                  <Box className="w-3.5 h-3.5 text-[#168CFF]" />
                  <span>Our Robot</span>
                </Link>
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0A0F1E]/80 border border-[#273449] hover:border-[#E91E79] text-xs font-mono text-[#B8C1D1] hover:text-white transition-colors"
                >
                  <ImageIcon className="w-3.5 h-3.5 text-[#E91E79]" />
                  <span>Gallery</span>
                </Link>
                <Link
                  href="/team-portfolio"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0A0F1E]/80 border border-[#273449] hover:border-[#8B5CF6] text-xs font-mono text-[#B8C1D1] hover:text-white transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#8B5CF6]" />
                  <span>Team Portfolio</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0A0F1E]/80 border border-[#273449] hover:border-[#168CFF] text-xs font-mono text-[#B8C1D1] hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#168CFF]" />
                  <span>Contact</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </GlowingEdgeCard>
    </div>
  );
}
