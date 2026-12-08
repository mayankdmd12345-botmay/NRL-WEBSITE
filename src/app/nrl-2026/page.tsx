"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Flag,
  Shield,
  FileText,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Download,
  Target,
  Zap,
} from "lucide-react";
import SectionHeader from "@/components/common/SectionHeader";
import { useData } from "@/context/DataContext";
import { siteImages } from "@/data/siteImages";
import ArenaStrategyBoard from "@/components/nrl/ArenaStrategyBoard";
import GlowingEdgeCard from "@/components/common/GlowingEdgeCard";
import ScrollReveal from "@/components/common/ScrollReveal";
import PageHeroBanner from "@/components/common/PageHeroBanner";

export default function NRL2026Page() {
  useData();

  return (
    <div className="min-h-screen bg-transparent py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* HEADER */}
        <PageHeroBanner
          badge="LEAGUE OVERVIEW"
          telemetryTag="NRL 2026 — HYPERDRIVE"
          titlePrefix="NRL 2026:"
          titleHighlight="HYPERDRIVE"
          subtitle="National Robotics League Season Briefing & Team Strategy"
          description="The National Robotics League (NRL) 2026 HYPERDRIVE challenged high-school engineering squads across India to construct fast, agile, and autonomous robotic systems capable of navigating high-speed arena tasks."
          accent="blue"
          metrics={[
            { label: "Autonomous Window", value: 15, suffix: "s", accent: "blue" },
            { label: "RF Link Latency", value: 15, prefix: "<", suffix: " ms", accent: "emerald" },
            { label: "Drive Wheels", value: 4, suffix: "WD", accent: "violet" },
            { label: "Trophies Won", value: 2, suffix: "×", accent: "magenta" },
          ]}
        />

        {/* COMPLIANCE & INDEPENDENCE NOTICE */}
        <ScrollReveal animation="fade-up" duration={480}>
          <div className="bg-[#101827] border border-[#273449] rounded-xl p-4 flex items-start gap-3 text-xs text-[#B8C1D1]">
            <AlertCircle className="w-5 h-5 text-[#168CFF] flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-white block mb-0.5">Official Disclaimer:</strong>
              This page presents TEAM 11 CM SHRI&apos;s independent engineering analysis, preparation, and match participation. This website represents our own team and is neither published by nor officially affiliated with the National Robotics League organization.
            </div>
          </div>
        </ScrollReveal>

        {/* OUR PREPARATION & STRATEGY */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ScrollReveal animation="flip-up" delay={40} duration={520} className="h-full">
            <GlowingEdgeCard className="rounded-xl h-full" innerClassName="p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-[#E91E79]" />
              <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight">
                Our Game Strategy
              </h3>
            </div>
            <p className="text-sm text-[#B8C1D1] leading-relaxed">
              In HYPERDRIVE, matches require a careful balance of deterministic autonomous scoring during the opening period and high-speed driver control during the teleoperated period.
            </p>
            <ul className="space-y-2.5 text-xs text-[#B8C1D1] pt-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#168CFF] flex-shrink-0 mt-0.5" />
                <span><strong>Autonomous Priority:</strong> Maximize initial points using reliable ultrasonic obstacle detection and optical line following.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#168CFF] flex-shrink-0 mt-0.5" />
                <span><strong>Low Center of Gravity:</strong> Prevent rollover during high-speed pivot turns across the arena surface.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#168CFF] flex-shrink-0 mt-0.5" />
                <span><strong>Rapid Pit Turnaround:</strong> Modular battery and motor connections allow complete electrical servicing in under 3 minutes.</span>
              </li>
            </ul>
            </GlowingEdgeCard>
          </ScrollReveal>

          <ScrollReveal animation="flip-up" delay={120} duration={520} className="h-full">
            <GlowingEdgeCard className="rounded-xl h-full" innerClassName="p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#168CFF]" />
              <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight">
                Engineering Execution
              </h3>
            </div>
            <p className="text-sm text-[#B8C1D1] leading-relaxed">
              Rather than overcomplicating with fragile multi-degree-of-freedom arms, TEAM 11 CM SHRI focused on an indestructible 4-wheel drive base, rock-solid motor torque, and custom ergonomic wireless remote control.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="bg-[#080D19] p-3 rounded border border-[#273449]">
                <span className="text-[10px] text-[#7E8B9F] uppercase font-tech">Chamber Score</span>
                <span className="text-sm font-bold text-white block mt-0.5">High Consistency</span>
              </div>
              <div className="bg-[#080D19] p-3 rounded border border-[#273449]">
                <span className="text-[10px] text-[#7E8B9F] uppercase font-tech">Drive Latency</span>
                <span className="text-sm font-bold text-[#168CFF] block mt-0.5">&lt; 15 ms RF link</span>
              </div>
            </div>
            </GlowingEdgeCard>
          </ScrollReveal>
        </div>

        {/* INTERACTIVE ARENA STRATEGY BOARD */}
        <ScrollReveal animation="fade-up" duration={520}>
          <ArenaStrategyBoard />
        </ScrollReveal>

        {/* ARENA VISUALS */}
        <ScrollReveal animation="fade-up" delay={80} duration={520}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="relative w-full h-80 rounded-xl overflow-hidden border border-[#273449] group">
              <Image
                src={siteImages.branding.bannerFabric}
                alt="TEAM 11 CM SHRI Banner in NRL 2026 Arena"
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080D19] via-transparent to-transparent opacity-60" />
              <span className="absolute bottom-3 left-3 text-xs bg-[#080D19]/80 px-2.5 py-1 rounded text-white font-tech border border-[#273449]">
                TEAM 11 CM SHRI • Arena Pit Banner
              </span>
            </div>

            <div className="relative w-full h-80 rounded-xl overflow-hidden border border-[#273449] group">
              <Image
                src={siteImages.awards.ceremonyStage}
                alt="Championship Presentation on Stage"
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080D19] via-transparent to-transparent opacity-60" />
              <span className="absolute bottom-3 left-3 text-xs bg-[#080D19]/80 px-2.5 py-1 rounded text-white font-tech border border-[#273449]">
                Delhi Regional Championship Ceremony
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* VERIFIED RESOURCES */}
        <ScrollReveal animation="fade-up" delay={80} duration={520}>
          <section>
          <GlowingEdgeCard className="rounded-lg" innerClassName="p-6 sm:p-8 space-y-4">
          <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#E91E79]" />
            Verified Technical Documents & Resources
          </h3>
          <p className="text-xs text-[#B8C1D1]">
            Official files and verified documentation submitted by TEAM 11 CM SHRI.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <a
              href={siteImages.documents.changemakerPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 rounded bg-[#080D19] border border-[#273449] hover:border-[#E91E79] transition-colors group"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#E91E79]" />
                <div>
                  <span className="text-xs font-bold text-white group-hover:text-[#E91E79] transition-colors block">
                    Changemaker Challenge Portfolio (PDF)
                  </span>
                  <span className="text-[10px] text-[#7E8B9F]">Official 14-page scientific report</span>
                </div>
              </div>
              <Download className="w-4 h-4 text-[#7E8B9F] group-hover:text-white transition-colors" />
            </a>

            <Link
              href="/engineering-portfolio"
              className="flex items-center justify-between p-4 rounded bg-[#080D19] border border-[#273449] hover:border-[#168CFF] transition-colors group"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#168CFF]" />
                <div>
                  <span className="text-xs font-bold text-white group-hover:text-[#168CFF] transition-colors block">
                    Engineering Architecture & Firmware
                  </span>
                  <span className="text-[10px] text-[#7E8B9F]">Hardware specifications & Arduino C++ code</span>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-[#7E8B9F] group-hover:text-white transition-colors" />
            </Link>
          </div>
            </GlowingEdgeCard>
          </section>
        </ScrollReveal>

      </div>
    </div>
  );
}

