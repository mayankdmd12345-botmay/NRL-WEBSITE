"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Trophy, Users, Image as ImageIcon, Cpu, Compass } from "lucide-react";
import { useData } from "@/context/DataContext";
import { siteImages } from "@/data/siteImages";
import ScrollReveal from "@/components/common/ScrollReveal";

export default function MockupPanels() {
  const { siteSettings, awards } = useData();

  return (
    <section className="py-14 md:py-20 bg-transparent border-b border-[#8B5CF6]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* ROW 1: ABOUT US (Left) & OUR ROBOT (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          
          {/* Card 1: About Us */}
          <ScrollReveal animation="fade-right" delay={40} duration={260} className="h-full">
            <div className="spatial-panel hover:border-[#E91E79]/60 rounded-xl p-6 flex flex-col sm:flex-row items-center gap-6 h-full">
              {/* Left Content */}
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-5 bg-[#E91E79] rounded-sm" />
                  <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight">
                    About Us
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#B8C1D1] leading-relaxed">
                  We are TEAM 11 CM SHRI – a student robotics team from {siteSettings.school}, united by a shared passion for innovation and a commitment to engineering excellence in the National Robotics League.
                </p>
                <div className="pt-2">
                  <Link
                    href="/team-portfolio"
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-white hover:text-[#E91E79] border border-[#273449] hover:border-[#E91E79] px-4 py-2 rounded bg-[#080D19] transition-colors"
                  >
                    <span>Our Journey</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Right Team Image Panel */}
              <div className="relative w-full sm:w-48 h-40 rounded overflow-hidden border border-[#273449] flex-shrink-0 bg-[#080D19]">
                <Image
                  src={siteImages.team.groupWithRobot}
                  alt="TEAM 11 CM SHRI Full Team Photo"
                  fill
                  sizes="(max-width: 640px) 100vw, 192px"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101827] via-transparent to-transparent opacity-40" />
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2: Our Robot */}
          <ScrollReveal animation="fade-left" delay={80} duration={260} className="h-full">
            <div className="spatial-panel hover:border-[#168CFF]/60 rounded-xl p-6 flex flex-col sm:flex-row items-center gap-6 h-full">
              {/* Left Content */}
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-5 bg-[#168CFF] rounded-sm" />
                  <h3 className="font-heading font-black text-xl text-white uppercase tracking-tight">
                    Our Robot
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-[#B8C1D1] leading-relaxed">
                  Designed for performance, built for competition. HyperDrive-V1 features high-torque geared motors, custom dual-stick remote control, and autonomous state machine navigation.
                </p>
                <div className="pt-2">
                  <Link
                    href="/our-robot"
                    className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-white hover:text-[#168CFF] border border-[#273449] hover:border-[#168CFF] px-4 py-2 rounded bg-[#080D19] transition-colors"
                  >
                    <span>Explore Robot</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Right Slanted Image Panel */}
              <div className="relative w-full sm:w-48 h-40 rounded overflow-hidden border border-[#273449] flex-shrink-0 bg-[#080D19]">
                <Image
                  src={siteImages.robot.competition}
                  alt="HyperDrive-V1 Competition Robot Chassis"
                  fill
                  sizes="(max-width: 640px) 100vw, 192px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101827] via-transparent to-transparent opacity-40" />
              </div>
            </div>
          </ScrollReveal>

        </div>

        {/* ROW 2: ACHIEVEMENTS (Restrained) | OUR TEAM | GALLERY (3 Columns) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Panel 1: Achievements */}
          <ScrollReveal animation="fade-up" delay={50} duration={600} className="h-full">
            <div className="bg-[#101827] border border-[#273449] hover:border-[#E91E79]/60 rounded-lg p-5 flex flex-col justify-between transition-smooth shadow h-full">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-4 bg-[#E91E79] rounded-sm" />
                    <h4 className="font-heading font-black text-base text-white uppercase tracking-tight">
                      Achievements
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#E91E79] bg-[#E91E79]/10 px-2 py-0.5 rounded border border-[#E91E79]/30">
                    2026 Double Winner
                  </span>
                </div>

                <p className="text-xs text-[#B8C1D1] mb-4">
                  Honoured with the Autonomous Challenge and Changemaker Challenge awards at NRL 2026.
                </p>

                {/* Award Badges */}
                <div className="space-y-2 mb-4">
                  {awards.slice(0, 2).map((a) => (
                    <div
                      key={a.id}
                      className="flex items-center gap-2 bg-[#080D19] p-2 rounded border border-[#273449] text-xs"
                    >
                      <Trophy className="w-3.5 h-3.5 text-[#E91E79] flex-shrink-0" />
                      <span className="font-semibold text-white truncate">{a.title}</span>
                      <span className="ml-auto text-[10px] text-[#7E8B9F]">{a.year}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/achievements"
                className="inline-flex items-center justify-between w-full text-xs font-heading font-bold text-white hover:text-[#E91E79] border border-[#273449] hover:border-[#E91E79] px-3.5 py-2 rounded bg-[#080D19] transition-colors"
              >
                <span>View Achievements</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Panel 2: Our Team */}
          <ScrollReveal animation="fade-up" delay={120} duration={600} className="h-full">
            <div className="bg-[#101827] border border-[#273449] hover:border-[#168CFF]/60 rounded-lg p-5 flex flex-col justify-between transition-smooth shadow h-full">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-4 bg-[#168CFF] rounded-sm" />
                    <h4 className="font-heading font-black text-base text-white uppercase tracking-tight">
                      Our Team
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono text-[#168CFF] bg-[#168CFF]/10 px-2 py-0.5 rounded border border-[#168CFF]/30">
                    10 Members
                  </span>
                </div>

                <p className="text-xs text-[#B8C1D1] mb-3">
                  A dedicated squad of student engineers, programmers, and strategists from CMS Sec-11, Rohini.
                </p>

                {/* Image Preview */}
                <div className="relative w-full h-28 rounded overflow-hidden border border-[#273449] mb-4 bg-[#080D19]">
                  <Image
                    src={siteImages.team.backs}
                    alt="TEAM 11 CM SHRI Team Members"
                    fill
                    sizes="(max-width: 768px) 100vw, 300px"
                    className="object-cover"
                  />
                </div>
              </div>

              <Link
                href="/team-portfolio#members"
                className="inline-flex items-center justify-between w-full text-xs font-heading font-bold text-white hover:text-[#168CFF] border border-[#273449] hover:border-[#168CFF] px-3.5 py-2 rounded bg-[#080D19] transition-colors"
              >
                <span>Meet the Team</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Panel 3: Gallery */}
          <ScrollReveal animation="fade-up" delay={190} duration={600} className="h-full">
            <div className="bg-[#101827] border border-[#273449] hover:border-[#E91E79]/60 rounded-lg p-5 flex flex-col justify-between transition-smooth shadow h-full">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-4 bg-[#E91E79] rounded-sm" />
                    <h4 className="font-heading font-black text-base text-white uppercase tracking-tight">
                      Gallery
                    </h4>
                  </div>
                  <span className="text-[10px] font-mono text-[#B8C1D1] bg-[#080D19] px-2 py-0.5 rounded border border-[#273449]">
                    158 Media
                  </span>
                </div>

                <p className="text-xs text-[#B8C1D1] mb-3">
                  Moments that inspire: competition trials, videos, award ceremonies, and engineering sessions.
                </p>

                {/* Image Stack / Polaroid collage matching mockup */}
                <div className="relative w-full h-28 rounded overflow-hidden border border-[#273449] mb-4 bg-[#080D19]">
                  <Image
                    src={siteImages.gallery.polaroidStack}
                    alt="TEAM 11 CM SHRI Gallery Memories"
                    fill
                    sizes="(max-width: 768px) 100vw, 300px"
                    className="object-cover"
                  />
                </div>
              </div>

              <Link
                href="/gallery"
                className="inline-flex items-center justify-between w-full text-xs font-heading font-bold text-white hover:text-[#E91E79] border border-[#273449] hover:border-[#E91E79] px-3.5 py-2 rounded bg-[#080D19] transition-colors"
              >
                <span>View Gallery & Videos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </ScrollReveal>

        </div>

      </div>
    </section>
  );
}
