export interface TeamMember {
  id: string; // Unique internal ID
  name: string;
  role: string;
  bio: string;
  image: string;
  order: number;
  responsibilities?: string[];
  joinedSeason?: string;
}

export interface Award {
  id: string;
  title: string;
  competition: string;
  year: number;
  category: string;
  description: string;
  awardPhoto?: string;
  certificateImage?: string;
  date: string;
  location: string;
  highlights?: string[];
  documentUrl?: string;
}

export interface RobotSpecification {
  id: string;
  name: string;
  season: string;
  category: string;
  status: string;
  heroImage: string;
  galleryImages: string[];
  mechanical: {
    chassis: string;
    drivetrain: string;
    wheels: string;
    dimensions: string;
    weight: string;
    materials: string;
    description: string;
  };
  electronics: {
    controller: string;
    microcontroller: string;
    motorDrivers: string;
    powerSystem: string;
    sensors: string[];
    description: string;
  };
  programming: {
    language: string;
    architecture: string;
    autonomousRoutines: string[];
    telemetry: string;
    description: string;
  };
  developmentStages: {
    stage: string;
    title: string;
    description: string;
    status: "Completed" | "In Progress" | "Planned";
  }[];
}

export interface EngineeringProject {
  id: string;
  title: string;
  category: "Mechanical" | "Electronics" | "Software" | "Autonomous" | "CAD" | "Changemaker";
  subtitle: string;
  summary: string;
  description: string;
  keyFeatures: string[];
  specifications: Record<string, string>;
  images: string[];
  diagrams?: string[];
  cadFiles?: { name: string; url: string; size: string }[];
  documentation?: { title: string; url: string; type: string }[];
  codeSnippets?: { language: string; filename: string; code: string }[];
  status: "Completed" | "Testing" | "Active";
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Team" | "Robots" | "Competition" | "Engineering" | "Workshops" | "Awards" | "Behind the Scenes" | "Videos";
  imageUrl: string;
  videoUrl?: string;
  isVideo?: boolean;
  caption: string;
  date?: string;
}

export interface SiteSettings {
  teamName: string;
  teamNumber: string;
  tagline: string;
  school: string;
  competition: string;
  teamCaptain: string;
  contactEmail: string;
  disclaimer: string;
  closingLine: string;
  socials: {
    youtube?: string;
    instagram?: string;
    discord?: string;
    github?: string;
  };
  heroText: {
    heading: string;
    subheading: string;
    primaryButtonText: string;
    primaryButtonLink: string;
    secondaryButtonText: string;
    secondaryButtonLink: string;
  };
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  status: "unread" | "read" | "replied";
}

export interface JourneyMilestone {
  year: string;
  month?: string;
  title: string;
  description: string;
  category: "Founding" | "Competition" | "Award" | "Workshop" | "Development";
}
