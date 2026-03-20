import data from './portfolio-data.json';

export interface PersonalInfo {
  name: string;
  firstName: string;
  role: string;
  email: string;
  location: string;
  github: string;
  linkedin: string;
  twitter: string;
  resumeUrl: string;
  bio: string;
  description: string;
  specialization: string;
  stats: { label: string; value: string }[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  type: 'work' | 'edu';
}

export interface Skill {
  name: string;
  icon: string;
  category: string;
  level: string;
}

export interface Project {
  title: string;
  description: string;
  imageId: string;
  tech: string[];
  github: string;
  live: string;
  category: string;
}

export interface PortfolioData {
  personalInfo: PersonalInfo;
  experiences: Experience[];
  skills: {
    technologies: Skill[];
    tools: string[];
  };
  projects: Project[];
}

export const portfolioData: PortfolioData = data as any;
