import type { Metadata, Viewport } from "next";
import "./globals.css";
import { DataProvider } from "@/context/DataContext";
import { ThemeProvider } from "@/context/ThemeContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/common/ScrollProgress";
import InteractiveSpatialBg from "@/components/common/InteractiveSpatialBg";
import InteractiveLogoPet from "@/components/common/InteractiveLogoPet";
import LightRays from "@/components/common/LightRays";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://team11cmshri.org"),
  title: {
    default: "TEAM 11 CM SHRI | Team No. 297 — NRL 2026",
    template: "%s | TEAM 11 CM SHRI",
  },
  description:
    "Official website of TEAM 11 CM SHRI (Team No. 297), DBRA CMS Sec-11, Rohini, competing in National Robotics League 2026 HYPERDRIVE. Winners of the Autonomous Challenge and Changemaker Challenge.",
  keywords: [
    "TEAM 11 CM SHRI",
    "Team 297",
    "National Robotics League",
    "NRL 2026",
    "HYPERDRIVE",
    "CMS Sec-11 Rohini",
    "Robotics",
    "Autonomous Challenge",
    "Changemaker Challenge",
  ],
  authors: [{ name: "TEAM 11 CM SHRI" }],
  creator: "TEAM 11 CM SHRI",
  icons: {
    icon: "/favicon.ico",
    apple: "/images/logo/team-11-logo.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://team11cmshri.org",
    title: "TEAM 11 CM SHRI | Team No. 297",
    description:
      "INNOVATE. ENGINEER. INSPIRE. Official portfolio of TEAM 11 CM SHRI — Autonomous & Changemaker Challenge Winners 2026.",
    siteName: "TEAM 11 CM SHRI",
    images: [
      {
        url: "/images/hero/hero-winning-team.jpg",
        width: 1200,
        height: 630,
        alt: "TEAM 11 CM SHRI Winning Celebration",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="crimson">
      <body className="min-h-screen flex flex-col selection:bg-[#E91E79] selection:text-white relative">
        <div className="fixed inset-0 spatial-grid-bg pointer-events-none opacity-45 z-0" aria-hidden="true" />
        <div className="fixed inset-0 pointer-events-none z-[1] opacity-50" aria-hidden="true">
          <LightRays
            raysOrigin="top-center"
            raysColor="#8B5CF6"
            raysSpeed={1.2}
            lightSpread={1.2}
            rayLength={1.9}
            followMouse={true}
            mouseInfluence={0.22}
            noiseAmount={0.02}
            distortion={0.06}
          />
        </div>
        <InteractiveSpatialBg />
        <ScrollProgress />
        <ThemeProvider>
          <DataProvider>
            <Navbar />
            <main className="flex-1 relative z-10">{children}</main>
            <Footer />
            <InteractiveLogoPet />
          </DataProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
