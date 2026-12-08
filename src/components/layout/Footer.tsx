"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Youtube, Instagram, MessageSquare, Github, Mail, MapPin, Award } from "lucide-react";
import { useData } from "@/context/DataContext";
import { siteImages } from "@/data/siteImages";

export default function Footer() {
  const { siteSettings } = useData();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#06091A]/95 border-t border-[#8B5CF6]/20 text-[#B8C1D1] relative overflow-hidden">
      {/* Top diagonal decorative stripe matching visual reference */}
      <div className="h-1.5 w-full gradient-accent-bar" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Identity & Real Logo */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-[#273449] bg-[#101827] flex-shrink-0">
                <Image
                  src={siteImages.logo.main}
                  alt="TEAM 11 CM SHRI Logo"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <span className="font-heading font-black text-lg text-white block">
                  TEAM 11 <span className="text-[#E91E79]">CM SHRI</span>
                </span>
                <span className="text-xs text-[#168CFF] font-tech tracking-wider font-semibold">
                  Team No. {siteSettings.teamNumber}
                </span>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-[#7E8B9F]">
              {siteSettings.tagline}
            </p>
            <div className="pt-1 flex items-center gap-2 text-xs text-[#B8C1D1]">
              <MapPin className="w-4 h-4 text-[#E91E79] flex-shrink-0" />
              <span>{siteSettings.school}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#B8C1D1]">
              <Mail className="w-4 h-4 text-[#168CFF] flex-shrink-0" />
              <a href={`mailto:${siteSettings.contactEmail}`} className="truncate hover:text-white transition-colors">
                {siteSettings.contactEmail}
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h3 className="font-heading font-bold text-sm text-white tracking-wider uppercase border-l-2 border-[#168CFF] pl-2">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/team-portfolio" className="hover:text-white transition-colors">
                  Our Team Portfolio
                </Link>
              </li>
              <li>
                <Link href="/engineering-portfolio" className="hover:text-white transition-colors">
                  Our Engineering Portfolio
                </Link>
              </li>
              <li>
                <Link href="/our-robot" className="hover:text-white transition-colors">
                  Our Robot (HyperDrive-V1)
                </Link>
              </li>
              <li>
                <Link href="/achievements" className="hover:text-white transition-colors">
                  Achievements & Awards (2026)
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">
                  Photo & Video Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Team
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Competition & Verified Awards */}
          <div className="space-y-3">
            <h3 className="font-heading font-bold text-sm text-white tracking-wider uppercase border-l-2 border-[#E91E79] pl-2">
              NRL 2026 Awards
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li className="bg-[#101827] p-2.5 rounded border border-[#273449]">
                <div className="flex items-center gap-1.5 font-semibold text-white">
                  <Award className="w-3.5 h-3.5 text-[#E91E79]" />
                  Autonomous Challenge — 2026
                </div>
                <div className="text-[11px] text-[#7E8B9F] mt-0.5">
                  National Robotics League (NRL) HYPERDRIVE
                </div>
              </li>
              <li className="bg-[#101827] p-2.5 rounded border border-[#273449]">
                <div className="flex items-center gap-1.5 font-semibold text-white">
                  <Award className="w-3.5 h-3.5 text-[#168CFF]" />
                  Changemaker Challenge — 2026
                </div>
                <div className="text-[11px] text-[#7E8B9F] mt-0.5">
                  Autonomous Ocean Wave Energy Generator
                </div>
              </li>
            </ul>
          </div>

          {/* Col 4: Connect & Motto */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-sm text-white tracking-wider uppercase border-l-2 border-[#168CFF] pl-2">
              Connect With Us
            </h3>
            <p className="text-xs text-[#7E8B9F]">
              Follow our engineering journey, match footage and project updates.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={siteSettings.socials.youtube || "https://youtube.com"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded bg-[#101827] border border-[#273449] flex items-center justify-center text-[#B8C1D1] hover:text-[#E91E79] hover:border-[#E91E79] transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={siteSettings.socials.instagram || "https://instagram.com"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded bg-[#101827] border border-[#273449] flex items-center justify-center text-[#B8C1D1] hover:text-[#E91E79] hover:border-[#E91E79] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={siteSettings.socials.discord || "https://discord.com"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded bg-[#101827] border border-[#273449] flex items-center justify-center text-[#B8C1D1] hover:text-[#168CFF] hover:border-[#168CFF] transition-colors"
                aria-label="Discord"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href={siteSettings.socials.github || "https://github.com"}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded bg-[#101827] border border-[#273449] flex items-center justify-center text-[#B8C1D1] hover:text-white hover:border-[#168CFF] transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-2">
              <span className="font-heading font-black text-sm text-white tracking-widest block">
                {siteSettings.closingLine || "TOGETHER, WE GO FURTHER."}
              </span>
              <span className="text-xs text-[#168CFF] font-tech tracking-wider">
                NRL 2026 — HYPERDRIVE
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar with diagonal stripes and disclaimer */}
        <div className="mt-12 pt-6 border-t border-[#273449]/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7E8B9F]">
          <div>
            © {currentYear} Team 11 CM SHRI. All Rights Reserved.
          </div>
          <div className="text-center sm:text-right text-[11px] max-w-md">
            {siteSettings.disclaimer}
          </div>
        </div>
      </div>
    </footer>
  );
}
