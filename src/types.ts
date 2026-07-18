export type Theme = 'light' | 'dark';

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  features: string[];
  category: 'Web Development' | 'Data Science' | 'Machine Learning' | 'Desktop Applications' | 'Other';
  date: string;
}

export interface Skill {
  name: string;
  level: number;
  icon?: string;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  duration: string;
  responsibilities: string[];
  achievements: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  coursework: string[];
  achievements: string[];
}

export interface Certification {
  id: string;
  name: string;
  organization: string;
  issueDate: string;
  credentialId?: string;
  credentialUrl?: string;
  image?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string; // Icon name reference
}

export interface ProfileData {
  name: string;
  titles: string[];
  bio: string;
  careerObjectives: string;
  yearsOfExperience: number;
  email: string;
  phone: string;
  location: string;
  socials: SocialLink[];
  resumeUrl: string;
}
