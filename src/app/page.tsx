"use client";

import React from "react";
import Link from "next/link";
import { Box, ArrowRight } from "lucide-react";
import Hero from "@/components/home/Hero";
import RobotPillarsShowcase from "@/components/home/RobotPillarsShowcase";
import PortfoliosSection from "@/components/home/PortfoliosSection";
import HeroCircularGallery from "@/components/common/HeroCircularGallery";
import LandingPreloader from "@/components/common/LandingPreloader";
import PartnerLogoTicker from "@/components/common/PartnerLogoTicker";
import TechMarquee from "@/components/common/TechMarquee";
import RobotViewer3D from "@/components/home/RobotViewer3D";
import KineticSplitHeading from "@/components/common/KineticSplitHeading";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <LandingPreloader />
      <Hero />

      {/* Partner, School & Team Logo Ticker Strip */}
      <PartnerLogoTicker />

      {/* Clean Kinetic Typography Marquee */}
      <div className="bg-[#101827]/75 border-y border-[#8B5CF6]/20">
        <TechMarquee
          items={[
            "TEAM 11 CM SHRI",
            "NRL 2026 HYPERDRIVE",
            "AUTONOMOUS NAVIGATION CHAMPIONS",
            "THE CHANGEMAKERS AWARD",
            "CMS SEC-11 ROHINI",
            "FIELD PROVEN ROBOTICS",
          ]}
          speed={26}
        />
      </div>

      {/* 3D Robot CAD Assembly Section (placed where Team Showcase was) */}
      <section className="py-12 md:py-16 bg-transparent border-b border-[#8B5CF6]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#168CFF]/15 border border-[#168CFF]/30 text-[#168CFF] text-[11px] font-mono font-bold uppercase tracking-widest mb-2">
                <Box className="w-3.5 h-3.5" />
                <span>3D CAD ASSEMBLY • 1,821 PARTS (robot.glb)</span>
              </div>
              <div>
                <KineticSplitHeading
                  prefix="HYPERDRIVE-V1"
                  highlight="3D"
                  outline="CAD"
                  fontVariant="hkg"
                  className="fluid-section-title"
                  showUnderline
                />
              </div>
            </div>
            <Link
              href="/our-robot"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-[#E91E79] via-[#8B5CF6] to-[#168CFF] text-white font-wide font-bold text-xs uppercase tracking-wider hover:opacity-95 transition-opacity self-start sm:self-auto"
            >
              <span>Full Robot Specs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="w-full h-[340px] sm:h-[440px] lg:h-[540px] rounded-2xl overflow-hidden border border-[#8B5CF6]/30 shadow-2xl">
            <RobotViewer3D />
          </div>
        </div>
      </section>

      {/* Animated 5-Pillar Bot Showcase */}
      <RobotPillarsShowcase />

      {/* Engineering & Team Portfolios */}
      <PortfoliosSection />

      {/* 3D WebGL Animated Gallery (All Photos) */}
      <section className="py-12 md:py-16 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <HeroCircularGallery showViewAllLink />
        </div>
      </section>
    </div>
  );
}
