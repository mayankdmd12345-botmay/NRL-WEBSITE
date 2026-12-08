"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Users,
  Award,
  Calendar,
  MapPin,
  Trophy,
  ArrowRight,
  Shield,
  Clock,
  Sparkles,
  FileText,
  Eye,
  Download,
} from "lucide-react";
import { useData } from "@/context/DataContext";
import SectionHeader from "@/components/common/SectionHeader";
import Lightbox from "@/components/common/Lightbox";
import PDFViewerModal from "@/components/common/PDFViewerModal";
import ScrollReveal from "@/components/common/ScrollReveal";
import TeamOrbitIllustration from "@/components/team/TeamOrbitIllustration";
import SubteamSynergyExplorer from "@/components/team/SubteamSynergyExplorer";
import GlowingEdgeCard from "@/components/common/GlowingEdgeCard";
import CinematicTeamShowcase from "@/components/team/CinematicTeamShowcase";
import ScrollJourneyTimeline from "@/components/team/ScrollJourneyTimeline";
import PageHeroBanner from "@/components/common/PageHeroBanner";
import AnimatedCounter from "@/components/common/AnimatedCounter";
import { siteImages } from "@/data/siteImages";

export default function TeamPortfolioPage() {
  const { awards, journey, siteSettings } = useData();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [pdfOpen, setPdfOpen] = useState(false);

  // Team photos for lightbox
  // To change any of these photos, update siteImages in src/data/siteImages.ts
  const teamPhotos = [
    {
      url: siteImages.hero.winningTeam,
      title: "Championship Victory Celebration",
      caption: "TEAM 11 CM SHRI celebrating with awards and robot as confetti fills the NRL arena.",
    },
    {
      url: siteImages.team.groupWithRobot,
      title: "Team & Mentors Display",
      caption: "All 10 team members and teacher-mentors with HyperDrive-V1 and trophies.",
    },
    {
      url: siteImages.awards.ceremonyStage,
      title: "Main Stage Award Presentation",
      caption: "Team on the Delhi Regional stage receiving championship recognition.",
    },
    {
      url: siteImages.team.jerseyDesign,
      title: "Official Team Apparel & Circuit Design",
      caption: "Circuit crest, DBRA CMS Sec_11, Rohini branding, and Team 297 badge.",
    },
    {
      url: siteImages.branding.bannerFabric,
      title: "Official Arena Banner",
      caption: "Fabric banner displayed at the National Robotics League competition arena.",
    },
    {
      url: siteImages.awards.trophyAutonomous,
      title: "Autonomous Navigation Champions Trophy",
      caption: "Real trophy for Autonomous Navigation Champions — NRL 2026 HYPERDRIVE.",
    },
    {
      url: siteImages.awards.trophyChangemaker,
      title: "The Changemakers Award Trophy",
      caption: "Real trophy for The Changemakers Award — NRL 2026 HYPERDRIVE.",
    },
  ];

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen bg-transparent py-12 md:py-16 relative overflow-hidden">
      {/* Team Portfolio Background Photo */}
      <div className="fixed inset-0 pointer-events-none z-0" aria-hidden="true">
        <Image
          src="/images/team/team-portfolio-bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-20"
        />
        <div
          className="absolute inset-0 opacity-80"
          style={{ background: "var(--site-bg)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16 md:space-y-24 relative z-10">
        
        {/* HEADER */}
        <PageHeroBanner
          badge="PORTFOLIO 01"
          telemetryTag={`TEAM NO. ${siteSettings.teamNumber} • ${siteSettings.school}`}
          titlePrefix="OUR TEAM"
          titleHighlight="PORTFOLIO"
          subtitle="The People Behind the Robots."
          description={`Welcome to the official Team Portfolio of TEAM 11 CM SHRI. We are 10 student engineers and innovators from ${siteSettings.school}, driven by curiosity, rigorous teamwork, and technical passion in the National Robotics League.`}
          accent="magenta"
          metrics={[
            { label: "Active Engineers", value: 10, accent: "magenta" },
            { label: "2026 NRL Awards", value: 2, suffix: "×", accent: "blue" },
            { label: "Official Team ID", value: 297, prefix: "#", accent: "violet" },
            { label: "Students Reached", value: 530, suffix: "+", accent: "emerald" },
          ]}
        >
          {siteImages.documents.teamPortfolioPdf ? (
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setPdfOpen(true)}
                className="btn-specular inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#E91E79] hover:bg-[#D8156B] text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors shadow focus:outline-none focus:ring-2 focus:ring-[#E91E79]"
              >
                <Eye className="w-4 h-4" />
                View Team Portfolio PDF
              </button>
              <a
                href={siteImages.documents.teamPortfolioPdf}
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#101827] hover:bg-[#152238] border border-[#273449] hover:border-[#168CFF] text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors focus:outline-none focus:ring-2 focus:ring-[#168CFF]"
              >
                <Download className="w-4 h-4 text-[#168CFF]" />
                Download PDF
              </a>
            </div>
          ) : (
            <p className="text-xs text-[#7E8B9F] font-mono bg-[#101827] border border-[#273449] rounded px-4 py-2 inline-block">
              Team Portfolio PDF not uploaded yet — set <code className="text-[#168CFF]">siteImages.documents.teamPortfolioPdf</code> in <code className="text-[#168CFF]">src/data/siteImages.ts</code>
            </p>
          )}
        </PageHeroBanner>

        {/* INTERACTIVE SQUAD CONSTELLATION */}
        <ScrollReveal animation="fade-up" duration={520}>
          <TeamOrbitIllustration />
        </ScrollReveal>

        {/* SECTION 1: ABOUT OUR TEAM & INTRODUCTION */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <ScrollReveal animation="fade-right" duration={520} className="lg:col-span-7 space-y-5">
            <SectionHeader
              title="About Our Team"
              subtitle="Cultivating hands-on STEM skills and collaborative problem-solving."
              accent="magenta"
            />
            <div className="space-y-4 text-sm text-[#B8C1D1] leading-relaxed">
              <p>
                TEAM 11 CM SHRI was founded at {siteSettings.school} to challenge ourselves in competitive robotics. Our philosophy centers on genuine peer learning, practical engineering design, and iterative testing.
              </p>
              <p>
                Every member contributes to our collective success—from mechanical structural assembly and high-current electrical wiring to deterministic autonomous programming and environmental innovation. In the 2026 season, our hard work culminated in double championship honors at NRL 2026 HYPERDRIVE.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4">
              <div className="bg-[#101827] p-4 rounded-xl border border-[#273449]">
                <div className="text-2xl font-black font-heading text-white">
                  <AnimatedCounter value={10} />
                </div>
                <div className="text-xs text-[#7E8B9F] mt-1 font-tech uppercase">Active Members</div>
              </div>
              <div className="bg-[#101827] p-4 rounded-xl border border-[#273449]">
                <div className="text-2xl font-black font-heading text-[#E91E79]">
                  <AnimatedCounter value={2} suffix="×" />
                </div>
                <div className="text-xs text-[#7E8B9F] mt-1 font-tech uppercase">2026 Awards Won</div>
              </div>
              <div className="bg-[#101827] p-4 rounded-xl border border-[#273449]">
                <div className="text-2xl font-black font-heading text-[#168CFF]">
                  <AnimatedCounter value={297} prefix="#" />
                </div>
                <div className="text-xs text-[#7E8B9F] mt-1 font-tech uppercase">Official Team ID</div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="fade-left" delay={100} duration={540} className="lg:col-span-5">
            {/* Change photo: siteImages.team.groupWithRobot in src/data/siteImages.ts */}
            <div
              className="relative w-full h-80 sm:h-96 rounded-xl overflow-hidden border border-[#273449] group cursor-pointer"
              onClick={() => openLightbox(1)}
            >
              <Image
                src={siteImages.team.groupWithRobot}
                alt="TEAM 11 CM SHRI Group Photo with Robot and Trophies"
                fill
                sizes="(max-width: 1024px) 100vw, 450px"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080D19] via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-3 left-3 right-3 text-xs text-white bg-[#080D19]/80 backdrop-blur-sm p-2 rounded border border-[#273449] flex items-center justify-between">
                <span>Team 11 CM SHRI &amp; Mentors</span>
                <span className="text-[10px] text-[#E91E79] font-tech font-bold uppercase">Click to Enlarge</span>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* INTERACTIVE SUBTEAM SYNERGY EXPLORER */}
        <ScrollReveal animation="fade-up" duration={520}>
          <SubteamSynergyExplorer />
        </ScrollReveal>

        {/* SECTION 2: OFFICIAL MEMBERS (ALL 10) */}
        <section id="members" className="scroll-mt-24 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#273449] pb-4">
            <SectionHeader
              title="Official Team Members"
              subtitle="All 10 confirmed members listed in official registration order. Internal IDs assigned."
              accent="magenta"
              className="mb-0"
            />
            <span className="text-xs font-mono text-[#7E8B9F] bg-[#101827] px-3 py-1.5 rounded border border-[#273449] self-start sm:self-auto">
              10 Verified Members
            </span>
          </div>

          {/* Redesigned Leadership & Management Team Showcase (11 Placeholder Containers) */}
          <CinematicTeamShowcase />

          <div className="text-xs text-[#7E8B9F] bg-[#101827] p-3.5 rounded-lg border border-[#273449]">
            <strong>Team Roster Status:</strong> All 10 verified leadership, engineering, design, documentation, and pit-crew roles are active for the NRL 2026 HYPERDRIVE season.
          </div>
        </section>

        {/* SECTION 3: ROLES & RESPONSIBILITIES MATRIX */}
        <section className="bg-[#101827] border border-[#273449] rounded-lg p-6 sm:p-8 space-y-6">
          <SectionHeader
            title="Roles & Responsibilities"
            subtitle="How our 10 members organize to engineer, test, and compete."
            accent="blue"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <GlowingEdgeCard className="rounded-xl h-full" innerClassName="p-5">
              <h4 className="font-heading font-bold text-sm text-white mb-2 flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#E91E79]" />
                Leadership & Strategy
              </h4>
              <p className="text-xs text-[#B8C1D1] leading-relaxed">
                Headed by Team Captain Mayank. Manages competition timelines, match strategy, pit schedules, and rule compliance.
              </p>
            </GlowingEdgeCard>

            <GlowingEdgeCard className="rounded-xl h-full" innerClassName="p-5">
              <h4 className="font-heading font-bold text-sm text-white mb-2 flex items-center gap-2">
                <Users className="w-4 h-4 text-[#168CFF]" />
                Mechanical Sub-Team
              </h4>
              <p className="text-xs text-[#B8C1D1] leading-relaxed">
                Oversees chassis fabrication, gear ratios, motor mounting, balance, and physical field repairs between competition heats.
              </p>
            </GlowingEdgeCard>

            <GlowingEdgeCard className="rounded-xl h-full" innerClassName="p-5">
              <h4 className="font-heading font-bold text-sm text-white mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#E91E79]" />
                Electronics & Control
              </h4>
              <p className="text-xs text-[#B8C1D1] leading-relaxed">
                Designs power distribution, sensor wiring, motor drivers, custom handheld remote controls, and battery safety monitoring.
              </p>
            </GlowingEdgeCard>

            <GlowingEdgeCard className="rounded-xl h-full" innerClassName="p-5">
              <h4 className="font-heading font-bold text-sm text-white mb-2 flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#168CFF]" />
                Software & Changemaker
              </h4>
              <p className="text-xs text-[#B8C1D1] leading-relaxed">
                Authors deterministic C++ autonomous routines, circuit simulations, and our Changemaker ocean wave energy engineering research.
              </p>
            </GlowingEdgeCard>
          </div>
        </section>

        {/* SECTION 4: OUR JOURNEY & EVENTS TIMELINE */}
        <section className="space-y-8">
          <SectionHeader
            title="Our Journey & Milestones"
            subtitle="The progression from team inception at CMS Sec-11, Rohini to double championship victory."
            accent="magenta"
          />

          <ScrollJourneyTimeline journey={journey} />
        </section>

        {/* SECTION 5: CONFIRMED AWARDS ON TEAM PORTFOLIO */}
        <section className="space-y-8">
          <SectionHeader
            title="Awards and Achievements"
            subtitle="Both confirmed honors won by TEAM 11 CM SHRI at National Robotics League 2026."
            accent="blue"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {awards.map((award, idx) => (
              <ScrollReveal
                key={award.id}
                animation="flip-up"
                delay={idx * 90}
                duration={520}
                className="h-full"
              >
                <GlowingEdgeCard
                  className="rounded-lg h-full"
                  innerClassName="p-6 justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-tech font-bold uppercase tracking-wider text-[#168CFF] bg-[#168CFF]/10 px-2.5 py-1 rounded border border-[#168CFF]/30">
                        {award.category}
                      </span>
                      <span className="text-xs font-mono text-white font-bold">
                        {award.year}
                      </span>
                    </div>

                    <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight mb-2">
                      {award.title}
                    </h3>
                    <p className="text-xs text-[#7E8B9F] mb-3">
                      {award.competition} • {award.location}
                    </p>
                    <p className="text-xs sm:text-sm text-[#B8C1D1] leading-relaxed mb-4">
                      {award.description}
                    </p>

                    {award.highlights && (
                      <ul className="space-y-1.5 text-xs text-[#B8C1D1] border-t border-[#273449] pt-3">
                        {award.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#E91E79] font-bold">•</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {award.awardPhoto && (
                    <div
                      className="relative w-full h-48 rounded overflow-hidden border border-[#273449] cursor-pointer group"
                      onClick={() => openLightbox(award.id.includes("autonomous") ? 5 : 6)}
                    >
                      <Image
                        src={award.awardPhoto}
                        alt={`${award.title} Award Trophy`}
                        fill
                        sizes="(max-width: 768px) 100vw, 500px"
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#101827] via-transparent to-transparent opacity-50" />
                      <span className="absolute bottom-2 left-2 text-[10px] bg-[#080D19]/80 px-2 py-0.5 rounded text-white font-tech">
                        Real Trophy Photo • Click to Expand
                      </span>
                    </div>
                  )}
                </GlowingEdgeCard>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* SECTION 6: TEAM PHOTOGRAPHS & COMPETITION MEMORIES */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#273449] pb-4">
            <SectionHeader
              title="Team Photographs & Memories"
              subtitle="Authentic visual records of our team in action at the championship."
              accent="magenta"
              className="mb-0"
            />
            <span className="text-xs text-[#7E8B9F] font-tech uppercase">
              Click any image to view in lightbox
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamPhotos.map((photo, index) => (
              <ScrollReveal
                key={index}
                animation="zoom-in"
                delay={(index % 3) * 70}
                duration={480}
                className="h-full"
              >
                <div
                  className="group relative bg-[#101827] border border-[#273449] hover:border-[#E91E79] rounded-xl overflow-hidden cursor-pointer transition-all duration-200 shadow flex flex-col h-full"
                  onClick={() => openLightbox(index)}
                >
                  <div className="relative w-full h-56 bg-[#080D19]">
                    <Image
                      src={photo.url}
                      alt={photo.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 380px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-heading font-bold text-sm text-white mb-1">
                        {photo.title}
                      </h4>
                      <p className="text-xs text-[#B8C1D1] line-clamp-2">
                        {photo.caption}
                      </p>
                    </div>
                    <div className="mt-3 text-[11px] font-tech text-[#E91E79] font-bold uppercase flex items-center justify-between">
                      <span>View Photo</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

      </div>

      {/* Lightbox Component */}
      <Lightbox
        isOpen={lightboxOpen}
        images={teamPhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : teamPhotos.length - 1))}
        onNext={() => setLightboxIndex((prev) => (prev < teamPhotos.length - 1 ? prev + 1 : 0))}
      />

      {/* PDF Viewer Modal (Team Portfolio PDF â€” when uploaded) */}
      {siteImages.documents.teamPortfolioPdf && (
        <PDFViewerModal
          isOpen={pdfOpen}
          onClose={() => setPdfOpen(false)}
          pdfUrl={siteImages.documents.teamPortfolioPdf}
          title="Team Portfolio — TEAM 11 CM SHRI"
          downloadFilename="TEAM-11-TEAM-PORTFOLIO.pdf"
        />
      )}
    </div>
  );
}

