"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, Moon, Sun, Flame } from "lucide-react";
import { useData } from "@/context/DataContext";
import { useTheme, SiteTheme } from "@/context/ThemeContext";
import { siteImages } from "@/data/siteImages";

const navLinks = [
  { name: "HOME", href: "/" },
  { name: "TEAM PORTFOLIO", href: "/team-portfolio" },
  { name: "ENGINEERING PORTFOLIO", href: "/engineering-portfolio" },
  { name: "OUR ROBOT", href: "/our-robot" },
  { name: "ACHIEVEMENTS", href: "/achievements" },
  { name: "GALLERY", href: "/gallery" },
  { name: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { siteSettings } = useData();
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const themes: { id: SiteTheme; label: string; icon: React.ReactNode }[] = [
    { id: "dark", label: "Dark", icon: <Moon className="w-3 h-3" /> },
    { id: "light", label: "Light", icon: <Sun className="w-3 h-3" /> },
    { id: "crimson", label: "Crimson", icon: <Flame className="w-3 h-3" /> },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        isScrolled
          ? "bg-[#060E1E]/95 backdrop-blur-md border-[#8B5CF6]/30"
          : "bg-[#0A0215]/80 backdrop-blur-sm border-[#273449]/50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 h-20">
          {/* Left: Real Logo + Team 11 CM SHRI + Tagline */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#E91E79] rounded-lg p-1 flex-shrink-0"
          >
            <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#273449] group-hover:border-[#E91E79] transition-colors flex-shrink-0 bg-[#101827]">
              <Image
                src={siteImages.logo.main}
                alt="TEAM 11 CM SHRI Logo"
                fill
                sizes="44px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col flex-shrink-0">
              <span
                className="font-heading font-black text-lg xl:text-xl tracking-wide whitespace-nowrap flex items-center gap-1.5"
                style={{ color: "var(--text-primary)" }}
              >
                <span>TEAM 11</span>
                <span style={{ color: "var(--accent-magenta)" }}>CM SHRI</span>
              </span>
              <span
                className="font-tech text-[11px] tracking-[0.16em] uppercase whitespace-nowrap"
                style={{ color: "var(--text-secondary)" }}
              >
                {siteSettings.tagline || "INNOVATE · ENGINEER · INSPIRE"}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-0.5 xl:space-x-1 flex-shrink-0" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  style={{
                    color: isActive ? "var(--text-primary)" : "var(--text-secondary)",
                  }}
                  className="px-2 xl:px-2.5 py-1.5 text-[11px] font-semibold tracking-wider uppercase transition-colors relative group rounded focus:outline-none focus:ring-2 focus:ring-[#168CFF] whitespace-nowrap"
                >
                  {link.name}
                  <span
                    className={`absolute bottom-0 left-2 right-2 h-[2px] transition-all duration-200 ${
                      isActive
                        ? "bg-[#E91E79]"
                        : "bg-transparent group-hover:bg-[#168CFF]/60"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: 3-Theme Switcher + Team No. 297 Badge */}
          <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
            <div
              className="flex items-center gap-1 p-1 rounded-full border border-[#273449]/40 bg-[#0A0F1E]/70"
              role="group"
              aria-label="Theme Switcher"
            >
              {themes.map((t) => {
                const active = theme === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTheme(t.id)}
                    title={`Switch to ${t.label} theme`}
                    style={active ? { color: "#FFFFFF" } : { color: "var(--text-secondary)" }}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider transition-all ${
                      active
                        ? t.id === "crimson"
                          ? "bg-[#DC143C] font-bold"
                          : t.id === "light"
                          ? "bg-gradient-to-r from-[#DB2777] to-[#2563EB] font-bold"
                          : "bg-gradient-to-r from-[#E91E79] to-[#168CFF] font-bold"
                        : "hover:opacity-100 opacity-85"
                    }`}
                  >
                    {t.icon}
                    <span className="hidden xl:inline">{t.label}</span>
                  </button>
                );
              })}
            </div>

            <div
              className="px-3 py-1.5 rounded-full border border-[#E91E79]/80 bg-[#E91E79]/10 text-xs font-bold tracking-widest font-tech shadow-sm whitespace-nowrap"
              style={{ color: "var(--text-primary)" }}
            >
              #{siteSettings.teamNumber}
            </div>
          </div>

          {/* Mobile / Tablet Hamburger Button */}
          <div className="flex items-center gap-2 lg:hidden flex-shrink-0">
            <div
              className="sm:hidden px-2.5 py-1 rounded-full border border-[#E91E79]/80 bg-[#E91E79]/10 text-[11px] font-bold font-tech"
              style={{ color: "var(--text-primary)" }}
            >
              #{siteSettings.teamNumber}
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              type="button"
              style={{ color: "var(--text-primary)" }}
              className="p-2 rounded-lg hover:bg-[#101827] focus:outline-none focus:ring-2 focus:ring-[#E91E79]"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0A1020] border-b border-[#273449] px-4 pt-2 pb-6 space-y-1.5 shadow-2xl">
          <div className="px-3 py-2 text-xs font-mono text-[#7E8B9F] border-b border-[#273449]/60 mb-2">
            TEAM 11 CM SHRI — {siteSettings.school}
          </div>
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-md text-sm font-semibold tracking-wider uppercase transition-colors ${
                  isActive
                    ? "bg-[#168CFF]/15 text-[#168CFF] border-l-4 border-[#E91E79]"
                    : "text-[#B8C1D1] hover:bg-[#101827] hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-[#273449]/60 space-y-3 px-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-mono text-[#7E8B9F] uppercase">Theme</span>
              <div className="flex items-center gap-1.5">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTheme(t.id)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono ${
                      theme === t.id
                        ? "bg-[#E91E79] text-white font-bold"
                        : "bg-[#101827] text-[#B8C1D1]"
                    }`}
                  >
                    {t.icon}
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#B8C1D1]">National Robotics League 2026</span>
              <span className="text-xs font-tech text-[#E91E79] font-bold">Team No. 297</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
