"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Trophy,
  Award,
  Calendar,
  MapPin,
  CheckCircle2,
  Download,
  FileText,
  Eye,
} from "lucide-react";
import { useData } from "@/context/DataContext";
import SectionHeader from "@/components/common/SectionHeader";
import Lightbox from "@/components/common/Lightbox";
import PDFViewerModal from "@/components/common/PDFViewerModal";
import ScrollReveal from "@/components/common/ScrollReveal";
import TrophyShowcaseInteractive from "@/components/achievements/TrophyShowcaseInteractive";
import GlowingEdgeCard from "@/components/common/GlowingEdgeCard";
import { siteImages } from "@/data/siteImages";

export default function AchievementsPage() {
  const { awards, siteSettings } = useData();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [pdfOpen, setPdfOpen] = useState(false);

  // Award lightbox photos â€” change via siteImages
  const awardPhotos = [
    {
      url: siteImages.awards.trophyAutonomous,
      title: "Autonomous Navigation Champions Trophy",
      caption: "NRL 2026 HYPERDRIVE â€” Autonomous Navigation Champions award trophy.",
    },
    {
      url: siteImages.awards.trophyChangemaker,
      title: "The Changemakers Award Trophy",
      caption: "NRL 2026 HYPERDRIVE â€” The Changemakers Award trophy for sustainable engineering.",
    },
    {
      url: siteImages.awards.ceremonyStage,
      title: "Championship Stage Award Presentation",
      caption: "TEAM 11 receiving championship recognition on the main Delhi Regional stage.",
    },
    {
      url: siteImages.team.groupWithRobot,
      title: "Team With Awards and Competition Robot",
      caption: "All 10 members and mentors proudly holding our two 2026 trophies and HyperDrive-V1.",
    },
    {
      url: siteImages.hero.winningTeam,
      title: "Winning Celebration Confetti",
      caption: "Celebration following the award ceremony at NRL 2026.",
    },
  ];

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="min-h-screen bg-transparent py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* HEADER */}
        <div className="border-b border-[#273449] pb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold font-tech uppercase tracking-widest bg-[#E91E79]/15 text-[#E91E79] border border-[#E91E79]/30">
              CONFIRMED HONORS
            </span>
            <span className="text-xs font-mono text-[#7E8B9F]">
              NRL 2026 HYPERDRIVE â€¢ TEAM NO. {siteSettings.teamNumber}
            </span>
          </div>

          <h1 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white uppercase tracking-tight">
            HONORS & <span className="text-[#E91E79]">ACHIEVEMENTS</span>
          </h1>
          <p className="mt-2 text-base text-[#168CFF] font-tech tracking-wider font-semibold">
            Recognizing Technical Rigor, Autonomous Excellence, and Sustainable Innovation.
          </p>
          <p className="mt-4 text-sm sm:text-base text-[#B8C1D1] max-w-3xl leading-relaxed">
            In our 2026 National Robotics League campaign, TEAM 11 CM SHRI earned two major awards celebrating our autonomous control engineering and our scientific wave energy research.
          </p>
        </div>

        {/* WINNING GROUP CELEBRATION PHOTO BANNER */}
        <ScrollReveal animation="fade-up" duration={600}>
          <div
            className="relative w-full h-72 sm:h-96 rounded-xl overflow-hidden border border-[#273449] group cursor-pointer shadow-2xl"
            onClick={() => openLightbox(4)}
          >
            <Image
              src={siteImages.hero.winningTeam}
              alt="TEAM 11 CM SHRI Winning Celebration"
              fill
              sizes="100vw"
              className="object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080D19] via-transparent to-transparent opacity-70" />
            <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#080D19]/90 p-3 rounded-lg border border-[#273449]">
              <div>
                <span className="text-sm font-heading font-black text-white uppercase block">
                  Championship Victory Moment
                </span>
                <span className="text-xs text-[#B8C1D1]">
                  TEAM 11 CM SHRI on the arena floor celebrating our 2026 achievements.
                </span>
              </div>
              <span className="text-[11px] font-tech uppercase font-bold text-[#E91E79] bg-[#E91E79]/10 px-3 py-1 rounded border border-[#E91E79]/30 self-start sm:self-auto">
                Click to View Full Photo
              </span>
            </div>
          </div>
        </ScrollReveal>

        {/* INTERACTIVE TROPHY SCHEMATIC & JUDGING RUBRIC */}
        <TrophyShowcaseInteractive />

        {/* REAL TROPHY PHOTOS (side by side) */}
        <ScrollReveal animation="fade-up" delay={100} duration={600}>
          <section className="space-y-6">
            <SectionHeader
              title="Our Winning Trophies"
              subtitle="Both real trophies from NRL 2026 HYPERDRIVE. Click any photo to expand."
              accent="magenta"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div
                className="relative w-full h-80 sm:h-96 rounded-xl overflow-hidden border border-[#273449] group cursor-pointer bg-[#101827]"
                onClick={() => openLightbox(0)}
              >
                <Image
                  src={siteImages.awards.trophyAutonomous}
                  alt="Autonomous Navigation Champions Trophy â€” NRL 2026 HYPERDRIVE"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080D19]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="block text-xs font-heading font-black text-white uppercase">
                    Autonomous Navigation Champions
                  </span>
                  <span className="text-[11px] text-[#E91E79] font-tech font-bold">NRL 2026 HYPERDRIVE</span>
                </div>
              </div>
              <div
                className="relative w-full h-80 sm:h-96 rounded-xl overflow-hidden border border-[#273449] group cursor-pointer bg-[#101827]"
                onClick={() => openLightbox(1)}
              >
                <Image
                  src={siteImages.awards.trophyChangemaker}
                  alt="The Changemakers Award Trophy â€” NRL 2026 HYPERDRIVE"
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080D19]/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="block text-xs font-heading font-black text-white uppercase">
                    The Changemakers Award
                  </span>
                  <span className="text-[11px] text-[#168CFF] font-tech font-bold">NRL 2026 HYPERDRIVE</span>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* TROPHY CARDS (Restrained, elegant engineering look) */}
        <section className="space-y-8">
          <SectionHeader
            title="Confirmed 2026 Awards"
            subtitle="Verified official tournament results from the National Robotics League 2026."
            accent="magenta"
          />

          {/* Team Members With 2026 Trophies Feature Banner */}
          <div
            className="spatial-panel rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center cursor-pointer group"
            onClick={() => openLightbox(3)}
          >
            <div className="lg:col-span-7 relative h-64 sm:h-80 w-full overflow-hidden bg-[#080D19]">
              <Image
                src={siteImages.team.groupWithRobot}
                alt="TEAM 11 CM SHRI Members Holding 2026 Trophies and HyperDrive-V1"
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0E1626]/70 hidden lg:block" />
            </div>
            <div className="lg:col-span-5 p-6 sm:p-8 space-y-3">
              <span className="spatial-pill inline-block px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-widest text-[#E91E79]">
                SQUAD 297 // CONFIRMED 2026
              </span>
              <h3 className="font-heading font-black text-xl sm:text-2xl text-white uppercase tracking-tight">
                Team Members With Both 2026 Trophies
              </h3>
              <p className="text-xs sm:text-sm text-[#B8C1D1] leading-relaxed">
                All 10 student engineers and mentors of TEAM 11 CM SHRI proudly holding our Autonomous Navigation Champions and Changemakers Award trophies alongside HyperDrive-V1.
              </p>
              <span className="inline-block text-xs font-mono text-[#168CFF] group-hover:underline">
                Click to view full-resolution team photo â†’
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {awards.map((award, index) => {
              const isAutonomous = award.id.includes("autonomous");

              return (
                <ScrollReveal
                  key={award.id}
                  animation={index === 0 ? "fade-right" : "fade-left"}
                  delay={100}
                  duration={600}
                  className="h-full"
                >
                  <GlowingEdgeCard
                    className="rounded-xl shadow-lg h-full"
                    innerClassName="p-6 sm:p-8 justify-between space-y-6"
                  >
                  <div className="space-y-4">
                    {/* Header Strip */}
                    <div className="flex items-center justify-between gap-2 border-b border-[#273449] pb-3">
                      <div className="flex items-center gap-2">
                        <Trophy className="w-5 h-5 text-[#E91E79]" />
                        <span className="text-xs font-tech font-bold uppercase tracking-wider text-white">
                          Award Entry #{index + 1}
                        </span>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#168CFF] bg-[#168CFF]/10 px-2.5 py-0.5 rounded border border-[#168CFF]/30">
                        Season {award.year}
                      </span>
                    </div>

                    {/* Title */}
                    <div>
                      <h3 className="font-heading font-black text-2xl text-white uppercase tracking-tight">
                        {award.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#7E8B9F] mt-1.5">
                        <span className="flex items-center gap-1 text-white font-medium">
                          <MapPin className="w-3.5 h-3.5 text-[#E91E79]" />
                          {award.location}
                        </span>
                        <span>â€¢</span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {award.date}
                        </span>
                      </div>
                    </div>

                    {/* Category */}
                    <div className="inline-block px-3 py-1 rounded bg-[#080D19] border border-[#273449] text-xs font-tech uppercase tracking-wider text-[#B8C1D1]">
                      Category: <span className="text-white font-semibold">{award.category}</span>
                    </div>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-[#B8C1D1] leading-relaxed">
                      {award.description}
                    </p>

                    {/* Highlights */}
                    {award.highlights && (
                      <div className="space-y-2 pt-2">
                        <span className="text-xs font-heading font-bold text-white uppercase tracking-wider block">
                          Technical Evaluation Highlights:
                        </span>
                        <ul className="space-y-1.5 text-xs text-[#B8C1D1]">
                          {award.highlights.map((h, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#168CFF] flex-shrink-0 mt-0.5" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  {/* Real Trophy Photo */}
                  <div className="space-y-3 pt-4 border-t border-[#273449]">
                    {award.awardPhoto ? (
                      <div
                        className="relative w-full h-56 rounded-lg overflow-hidden border border-[#273449] cursor-pointer group bg-[#080D19]"
                        onClick={() => openLightbox(isAutonomous ? 0 : 1)}
                      >
                        <Image
                          src={award.awardPhoto}
                          alt={`${award.title} â€” Real Trophy Photo`}
                          fill
                          sizes="500px"
                          className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#080D19] via-transparent to-transparent opacity-50" />
                        <span className="absolute bottom-2 left-2 text-[10px] font-tech text-white bg-[#080D19]/80 px-2 py-0.5 rounded border border-[#273449]">
                          Real Trophy Photo â€¢ Click to Expand
                        </span>
                      </div>
                    ) : (
                      <div className="h-28 rounded border border-dashed border-[#273449] flex items-center justify-center text-xs text-[#7E8B9F] bg-[#080D19]">
                        Trophy photo placeholder â€” replace via siteImages.awards in src/data/siteImages.ts
                      </div>
                    )}

                    {/* PDF Download (Changemaker only) */}
                    {award.documentUrl && (
                      <div className="flex flex-col sm:flex-row gap-2">
                        <button
                          onClick={() => setPdfOpen(true)}
                          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-[#E91E79] hover:bg-[#D8156B] text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                          <span>View Portfolio PDF</span>
                        </button>
                        <a
                          href={award.documentUrl}
                          download
                          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-[#168CFF] hover:bg-[#0D7BE6] text-white font-heading font-bold text-xs uppercase tracking-wider transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          <span>Download PDF</span>
                        </a>
                      </div>
                    )}
                  </div>
                </GlowingEdgeCard>
              </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* TIMELINE OF COMPETITION RECOGNITION */}
        <section className="bg-[#101827] border border-[#273449] rounded-xl p-6 sm:p-8 space-y-6">
          <SectionHeader
            title="Achievement Timeline"
            subtitle="Verified milestone chronology leading to tournament recognition."
            accent="blue"
          />

          <div className="relative border-l-2 border-[#273449] ml-4 space-y-6 pl-6">
            <div className="relative">
              <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#168CFF] border-2 border-[#080D19]" />
              <div className="text-xs font-mono text-[#168CFF]">February 2026</div>
              <h4 className="font-heading font-bold text-white text-sm">Changemaker Challenge Victory</h4>
              <p className="text-xs text-[#B8C1D1] mt-1">
                Official presentation of &apos;Harnessing Sea Waves for a Greener Tomorrow&apos; ocean point absorber to the NRL panel, earning The Changemakers Award.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#E91E79] border-2 border-[#080D19]" />
              <div className="text-xs font-mono text-[#E91E79]">February 2026</div>
              <h4 className="font-heading font-bold text-white text-sm">Autonomous Navigation Champions</h4>
              <p className="text-xs text-[#B8C1D1] mt-1">
                Precision autonomous navigation run successfully executed in the competition arena, earning the Autonomous Navigation Champions trophy.
              </p>
            </div>
          </div>
        </section>

      </div>

      {/* Lightbox */}
      <Lightbox
        isOpen={lightboxOpen}
        images={awardPhotos}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxOpen(false)}
        onPrev={() => setLightboxIndex((prev) => (prev > 0 ? prev - 1 : awardPhotos.length - 1))}
        onNext={() => setLightboxIndex((prev) => (prev < awardPhotos.length - 1 ? prev + 1 : 0))}
      />

      {/* PDF Viewer Modal */}
      {siteImages.documents.changemakerPdf && (
        <PDFViewerModal
          isOpen={pdfOpen}
          onClose={() => setPdfOpen(false)}
          pdfUrl={siteImages.documents.changemakerPdf}
          title="Changemaker Portfolio â€” TEAM 11 CM SHRI"
          downloadFilename="TEAM-11-CHANGEMAKER-PORTFOLIO.pdf"
        />
      )}
    </div>
  );
}

