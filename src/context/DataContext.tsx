"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import {
  TeamMember,
  Award,
  RobotSpecification,
  EngineeringProject,
  GalleryItem,
  SiteSettings,
  ContactSubmission,
  JourneyMilestone,
} from "@/types";
import {
  initialSiteSettings,
  initialTeamMembers,
  initialAwards,
  initialRobot,
  initialProjects,
  initialGallery,
  initialJourney,
} from "@/data/initialData";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

interface DataContextType {
  siteSettings: SiteSettings;
  updateSiteSettings: (settings: SiteSettings) => void;
  teamMembers: TeamMember[];
  updateTeamMember: (member: TeamMember) => void;
  addTeamMember: (member: TeamMember) => void;
  deleteTeamMember: (id: string) => void;
  reorderTeamMembers: (members: TeamMember[]) => void;
  awards: Award[];
  updateAward: (award: Award) => void;
  addAward: (award: Award) => void;
  deleteAward: (id: string) => void;
  robot: RobotSpecification;
  updateRobot: (robot: RobotSpecification) => void;
  projects: EngineeringProject[];
  updateProject: (project: EngineeringProject) => void;
  addProject: (project: EngineeringProject) => void;
  deleteProject: (id: string) => void;
  gallery: GalleryItem[];
  addGalleryItem: (item: GalleryItem) => void;
  deleteGalleryItem: (id: string) => void;
  journey: JourneyMilestone[];
  contactSubmissions: ContactSubmission[];
  addContactSubmission: (sub: Omit<ContactSubmission, "id" | "createdAt" | "status">) => void;
  markSubmissionRead: (id: string) => void;
  deleteSubmission: (id: string) => void;
  isDemoMode: boolean;
  resetToDefaults: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(initialSiteSettings);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(initialTeamMembers);
  const [awards, setAwards] = useState<Award[]>(initialAwards);
  const [robot, setRobot] = useState<RobotSpecification>(initialRobot);
  const [projects, setProjects] = useState<EngineeringProject[]>(initialProjects);
  const [gallery, setGallery] = useState<GalleryItem[]>(initialGallery);
  const [journey, setJourney] = useState<JourneyMilestone[]>(initialJourney);
  const [contactSubmissions, setContactSubmissions] = useState<ContactSubmission[]>([]);
  const [isDemoMode, setIsDemoMode] = useState<boolean>(!isSupabaseConfigured);

  // Clear stale local caches so changes to images and files always reflect immediately
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem("team11_gallery");
        localStorage.removeItem("team11_awards");
        localStorage.removeItem("team11_robot");
        localStorage.removeItem("team11_projects");
        localStorage.removeItem("team11_members");
        localStorage.removeItem("team11_settings");
      } catch (err) {
        // ignore
      }
    }
  }, []);

  const updateSiteSettings = (settings: SiteSettings) => {
    setSiteSettings(settings);
    if (typeof window !== "undefined") {
      localStorage.setItem("team11_settings", JSON.stringify(settings));
    }
  };

  const updateTeamMember = (updatedMember: TeamMember) => {
    const updated = teamMembers.map((m) =>
      m.id === updatedMember.id ? updatedMember : m
    );
    setTeamMembers(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("team11_members", JSON.stringify(updated));
    }
  };

  const addTeamMember = (newMember: TeamMember) => {
    const updated = [...teamMembers, newMember];
    setTeamMembers(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("team11_members", JSON.stringify(updated));
    }
  };

  const deleteTeamMember = (id: string) => {
    const updated = teamMembers.filter((m) => m.id !== id);
    setTeamMembers(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("team11_members", JSON.stringify(updated));
    }
  };

  const reorderTeamMembers = (members: TeamMember[]) => {
    setTeamMembers(members);
    if (typeof window !== "undefined") {
      localStorage.setItem("team11_members", JSON.stringify(members));
    }
  };

  const updateAward = (updatedAward: Award) => {
    const updated = awards.map((a) => (a.id === updatedAward.id ? updatedAward : a));
    setAwards(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("team11_awards", JSON.stringify(updated));
    }
  };

  const addAward = (newAward: Award) => {
    const updated = [newAward, ...awards];
    setAwards(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("team11_awards", JSON.stringify(updated));
    }
  };

  const deleteAward = (id: string) => {
    const updated = awards.filter((a) => a.id !== id);
    setAwards(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("team11_awards", JSON.stringify(updated));
    }
  };

  const updateRobot = (updatedRobot: RobotSpecification) => {
    setRobot(updatedRobot);
    if (typeof window !== "undefined") {
      localStorage.setItem("team11_robot", JSON.stringify(updatedRobot));
    }
  };

  const updateProject = (updatedProject: EngineeringProject) => {
    const updated = projects.map((p) =>
      p.id === updatedProject.id ? updatedProject : p
    );
    setProjects(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("team11_projects", JSON.stringify(updated));
    }
  };

  const addProject = (newProject: EngineeringProject) => {
    const updated = [newProject, ...projects];
    setProjects(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("team11_projects", JSON.stringify(updated));
    }
  };

  const deleteProject = (id: string) => {
    const updated = projects.filter((p) => p.id !== id);
    setProjects(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("team11_projects", JSON.stringify(updated));
    }
  };

  const addGalleryItem = (item: GalleryItem) => {
    const updated = [item, ...gallery];
    setGallery(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("team11_gallery", JSON.stringify(updated));
    }
  };

  const deleteGalleryItem = (id: string) => {
    const updated = gallery.filter((g) => g.id !== id);
    setGallery(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("team11_gallery", JSON.stringify(updated));
    }
  };

  const addContactSubmission = (sub: Omit<ContactSubmission, "id" | "createdAt" | "status">) => {
    const newSubmission: ContactSubmission = {
      ...sub,
      id: "sub-" + Date.now(),
      createdAt: new Date().toISOString(),
      status: "unread",
    };
    const updated = [newSubmission, ...contactSubmissions];
    setContactSubmissions(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("team11_submissions", JSON.stringify(updated));
    }
  };

  const markSubmissionRead = (id: string) => {
    const updated = contactSubmissions.map((s) =>
      s.id === id ? { ...s, status: "read" as const } : s
    );
    setContactSubmissions(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("team11_submissions", JSON.stringify(updated));
    }
  };

  const deleteSubmission = (id: string) => {
    const updated = contactSubmissions.filter((s) => s.id !== id);
    setContactSubmissions(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("team11_submissions", JSON.stringify(updated));
    }
  };

  const resetToDefaults = () => {
    setSiteSettings(initialSiteSettings);
    setTeamMembers(initialTeamMembers);
    setAwards(initialAwards);
    setRobot(initialRobot);
    setProjects(initialProjects);
    setGallery(initialGallery);
    setJourney(initialJourney);
    if (typeof window !== "undefined") {
      localStorage.removeItem("team11_settings");
      localStorage.removeItem("team11_members");
      localStorage.removeItem("team11_awards");
      localStorage.removeItem("team11_robot");
      localStorage.removeItem("team11_projects");
      localStorage.removeItem("team11_gallery");
    }
  };

  return (
    <DataContext.Provider
      value={{
        siteSettings,
        updateSiteSettings,
        teamMembers,
        updateTeamMember,
        addTeamMember,
        deleteTeamMember,
        reorderTeamMembers,
        awards,
        updateAward,
        addAward,
        deleteAward,
        robot,
        updateRobot,
        projects,
        updateProject,
        addProject,
        deleteProject,
        gallery,
        addGalleryItem,
        deleteGalleryItem,
        journey,
        contactSubmissions,
        addContactSubmission,
        markSubmissionRead,
        deleteSubmission,
        isDemoMode,
        resetToDefaults,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}
