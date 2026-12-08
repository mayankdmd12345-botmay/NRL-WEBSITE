/**
 * SITE IMAGES — CENTRALIZED CONFIGURATION
 * =========================================
 * To swap any image on the website, change its path here.
 * All paths are relative to /public — just change the string value.
 *
 * USAGE:  import { siteImages } from "@/data/siteImages";
 *         <Image src={siteImages.hero.winningTeam} ... />
 */

export const siteImages = {
  // ─── LOGO ───────────────────────────────────────────────────────────────
  logo: {
    /** Team circular logo used in Navbar, Footer, and Open Graph */
    main: "/images/logo/team-11-logo.png",
    /** Fallback JPG version */
    jpg: "/images/logo/team-11-logo.jpg",
  },

  // ─── HERO SECTION ────────────────────────────────────────────────────────
  hero: {
    /**
     * Full-width hero background photo (the winning team celebration).
     * This is the MAIN photo shown across the entire hero section.
     * Swap with any portrait/landscape shot of the team — full-bleed.
     */
    winningTeam: "/images/hero/hero-winning-team.jpg",
  },

  // ─── AWARDS / TROPHIES ──────────────────────────────────────────────────
  awards: {
    /**
     * Real trophy photo for the Autonomous Navigation Champions award.
     * Black + gold slanted NRL trophy with "Autonomous Navigation Champions" text.
     */
    trophyAutonomous: "/images/awards/trophy-autonomous-navigation.jpg",

    /**
     * Real trophy photo for The Changemakers Award.
     * Same NRL trophy style with "The Changemakers Award" engraving.
     */
    trophyChangemaker: "/images/awards/trophy-changemakers-award.jpg",

    /**
     * Award ceremony stage photo (team on stage receiving recognition).
     */
    ceremonyStage: "/images/awards/award-ceremony-stage.jpg",
  },

  // ─── TEAM PHOTOS ────────────────────────────────────────────────────────
  team: {
    /**
     * Full team group photo with robot and trophies (11 people + mentors).
     * Used in Team Portfolio intro and Engineering Portfolio.
     */
    groupWithRobot: "/images/team/team-with-robot-and-trophies.jpg",

    /**
     * Official team jersey / t-shirt design (front + back with circuit crest).
     */
    jerseyDesign: "/images/team/team-tshirt-design.jpg",

    /**
     * Team members showing backs of jerseys — circuit board art.
     */
    backs: "/images/team/team-backs.jpg",

    /**
     * Individual member jersey close-up shot.
     */
    memberJersey: "/images/team/team-member-jersey.jpg",

    /**
     * Same as hero.winningTeam — confetti celebration after victory.
     */
    confettiCelebration: "/images/team/team-confetti-celebration.jpg",
  },

  // ─── ROBOT PHOTOS ────────────────────────────────────────────────────────
  robot: {
    /**
     * HyperDrive-V1 competition robot chassis close-up.
     * Used as hero on the robot page and engineering portfolio overview.
     */
    competition: "/images/robot/competition-robot.jpg",

    /**
     * Robot displayed alongside the team (same as team.groupWithRobot).
     */
    teamDisplay: "/images/robot/robot-team-display.jpg",
  },

  // ─── BRANDING / BANNERS ─────────────────────────────────────────────────
  branding: {
    /**
     * Large fabric banner displayed at the NRL 2026 arena.
     * "NATIONAL ROBOTICS LEAGUE — TEAM 11 — CM SHRI — 297"
     */
    bannerFabric: "/images/branding/team-banner-fabric.jpg",

    /**
     * Card-style team banner graphic (black background, logo, 297).
     */
    bannerCard: "/images/branding/team-banner-card.jpg",
  },

  // ─── GALLERY ─────────────────────────────────────────────────────────────
  gallery: {
    /**
     * Polaroid/stack-style gallery preview thumbnail.
     */
    polaroidStack: "/images/hero/hero-winning-team.jpg",
  },

  // ─── PORTFOLIO PDFs ──────────────────────────────────────────────────────
  documents: {
    /**
     * Official 24-page Engineering Portfolio PDF.
     */
    engineeringPdf: "/documents/TEAM-11-ENGINEERING-PORTFOLIO.pdf",

    /**
     * Official 14-page Changemaker Portfolio PDF.
     * Shown in both the Engineering Portfolio and Achievements page.
     */
    changemakerPdf: "/documents/TEAM-11-CHANGEMAKER-PORTFOLIO.pdf",

    /**
     * Team Portfolio PDF — Enabled using official Engineering Portfolio document.
     */
    teamPortfolioPdf: "/documents/TEAM-11-ENGINEERING-PORTFOLIO.pdf" as string | null,
  },
} as const;
