/**
 * Portfolio Data Models & State Contracts
 */

export interface ModelCardSpecs {
  name: string;
  eyes: string;
  hair: string;
  height: string;
  location: string;
  locationDetails: string;
  keywords: string;
  moods: string;
  wearing: string;
  tips: string;
  lookNumber: string;
}

export interface ProfileData {
  badgeAgency: string; // e.g. "HARSHSUPREMACY"
  badgeId: string; // e.g. "P-9A73J"
  badgeSec: string; // e.g. "SEC: 18"
  badgeCode: string; // e.g. "AABBCC"
  badgeYear: string; // e.g. "2007©"
  badgeSub: string; // e.g. "harshsupremacyclubagency"
  name: string; // "Darren Watkins"
  role: string; // "Creative Director & Visual Strategist"
  avatarUrl: string; // Default photo
  bio: string;
  status: string; // "Available for Select Commissions"
  email: string;
  telegram: string;
  instagram: string;
  github: string;
  behance: string;
  modelCard: ModelCardSpecs;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  year: string;
  client: string;
  role: string;
  description: string;
  details: string;
  tags: string[];
  imageUrl: string;
  featured?: boolean;
  externalLink?: string;
}

export interface ResumeExperience {
  id: string;
  period: string;
  role: string;
  company: string;
  location: string;
  description: string;
  achievements: string[];
}

export interface ResumeEducation {
  id: string;
  period: string;
  degree: string;
  institution: string;
  location: string;
}

export interface ResumeData {
  summary: string;
  skills: string[];
  tools: string[];
  languages: string[];
  experience: ResumeExperience[];
  education: ResumeEducation[];
}

export interface ArchivePhoto {
  id: string;
  title: string;
  imageUrl: string;
  date: string;
  location: string;
  notes: string;
  rotation: number; // for realistic polaroid tilt
}

export interface PortfolioData {
  profile: ProfileData;
  projects: ProjectItem[];
  resume: ResumeData;
  archive: ArchivePhoto[];
}
