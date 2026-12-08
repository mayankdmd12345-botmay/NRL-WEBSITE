"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Users, Cpu, ShieldCheck, CheckCircle2 } from "lucide-react";
import { siteImages } from "@/data/siteImages";
import ScrollReveal from "@/components/common/ScrollReveal";
import KineticSplitHeading from "@/components/common/KineticSplitHeading";
import GlowingEdgeCard from "@/components/common/GlowingEdgeCard";

export default function PortfoliosSection() {
  return (
    <section className="py-16 md:py-24 bg-transparent border-b border-[#8B5CF6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wider font-mono uppercase border border-[#168CFF]/40 text-[#168CFF] bg-[#168CFF]/10 mb-3">
            Two Distinct Portfolios
          </div>
          <div>
            <KineticSplitHeading
              prefix="EXPLORE OUR"
              highlight="PORTFOLIOS"
              fontVariant="display"
              className="fluid-section-title"
            />
          </div>
          <p className="mt-3 text-sm sm:text-base text-[#B8C1D1] leading-relaxed">
            Delve into the dual pillars of TEAM 11 CM SHRI: our student-led culture and collaborative journey, and the rigorous mechanical, electronic, and autonomous engineering that drives our competition robot.
          </p>
        </div>

        {/* Two Equally Prominent Large Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          
          {/* PANEL 1: TEAM PORTFOLIO */}
          <ScrollReveal animation="flip-up" delay={60} duration={540}>
            <GlowingEdgeCard className="rounded-xl h-full" innerClassName="justify-between">
            {/* Top Accent Strip */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#E91E79] via-[#8B5CF6] to-[#168CFF]" />

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                {/* Header Tag */}
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-2 text-xs font-tech font-bold tracking-widest text-[#E91E79] uppercase">
                    <Users className="w-4 h-4" />
                    <span>PORTFOLIO 01</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#7E8B9F] bg-[#101827] px-2.5 py-1 rounded border border-[#273449]">
                    10 Team Members
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mb-3">
                  TEAM PORTFOLIO
                </h3>

                {/* Subtitle / Description */}
                <p className="text-sm sm:text-base text-[#B8C1D1] leading-relaxed mb-6">
                  The people, passion and achievements behind TEAM 11 CM SHRI.
                </p>

                {/* Key Highlights list */}
                <ul className="space-y-2 mb-6 text-xs text-[#B8C1D1]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E91E79]" />
                    <span>All 10 official team member profiles & leadership</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E91E79]" />
                    <span>Founding journey, season milestones & outreach</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#E91E79]" />
                    <span>Competition memories & double-award documentation</span>
                  </li>
                </ul>
              </div>

              {/* Panel Image Showcase */}
              <div className="relative w-full h-52 sm:h-60 rounded overflow-hidden border border-[#273449] mb-6">
                <Image
                  src={siteImages.awards.ceremonyStage}
                  alt="TEAM 11 CM SHRI Championship Stage Celebration"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1626] via-transparent to-transparent opacity-60" />
                <span className="absolute bottom-2 left-2 text-[11px] font-mono bg-[#080D19]/80 px-2 py-0.5 rounded text-white border border-[#273449]">
                  Team No. 297 • Delhi Regional Champions
                </span>
              </div>

              {/* Action Button */}
              <Link
                href="/team-portfolio"
                className="btn-specular w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-[#E91E79] hover:bg-[#D8156B] text-white font-heading font-bold text-xs sm:text-sm tracking-wider uppercase transition-smooth shadow focus:outline-none focus:ring-2 focus:ring-[#E91E79]"
              >
                <span>EXPLORE TEAM PORTFOLIO</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </GlowingEdgeCard>
          </ScrollReveal>

          {/* PANEL 2: ENGINEERING PORTFOLIO */}
          <ScrollReveal animation="flip-up" delay={150} duration={540}>
            <GlowingEdgeCard className="rounded-xl h-full" innerClassName="justify-between">
            {/* Top Accent Strip */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#168CFF] via-[#8B5CF6] to-[#E91E79]" />

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                {/* Header Tag */}
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-2 text-xs font-tech font-bold tracking-widest text-[#168CFF] uppercase">
                    <Cpu className="w-4 h-4" />
                    <span>PORTFOLIO 02</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#7E8B9F] bg-[#101827] px-2.5 py-1 rounded border border-[#273449]">
                    Hardware · Firmware · CAD
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-tight mb-3">
                  ENGINEERING PORTFOLIO
                </h3>

                {/* Subtitle / Description */}
                <p className="text-sm sm:text-base text-[#B8C1D1] leading-relaxed mb-6">
                  Explore our robots, mechanisms, electronics, programming and engineering projects.
                </p>

                {/* Key Highlights list */}
                <ul className="space-y-2 mb-6 text-xs text-[#B8C1D1]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#168CFF]" />
                    <span>HyperDrive-V1 chassis, drivetrain & sensor electronics</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#168CFF]" />
                    <span>Autonomous Challenge control software & state machines</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#168CFF]" />
                    <span>Changemaker Ocean Wave Energy Generator & firmware</span>
                  </li>
                </ul>
              </div>

              {/* Panel Image Showcase */}
              <div className="relative w-full h-52 sm:h-60 rounded overflow-hidden border border-[#273449] mb-6">
                <Image
                  src="/images/engineering-portfolio-cover.png"
                  alt="TEAM 11 CM SHRI — Engineering Portfolio 2026 Cover"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E1626] via-transparent to-transparent opacity-60" />
                <span className="absolute bottom-2 left-2 text-[11px] font-mono bg-[#080D19]/80 px-2 py-0.5 rounded text-white border border-[#273449]">
                  TEAM 11 CM SHRI — Engineering Portfolio 2026
                </span>
              </div>

              {/* Action Button */}
              <Link
                href="/engineering-portfolio"
                className="btn-specular w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-[#168CFF] hover:bg-[#0D7BE6] text-white font-heading font-bold text-xs sm:text-sm tracking-wider uppercase transition-smooth shadow focus:outline-none focus:ring-2 focus:ring-[#168CFF]"
              >
                <span>EXPLORE ENGINEERING PORTFOLIO</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </GlowingEdgeCard>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
