import { LucideIcon } from 'lucide-react';

export interface Education {
  institution: string;
  location: string;
  degree: string;
  major: string;
  gpa: string;
  date: string;
}

export interface Experience {
  company: string;
  location: string;
  role: string;
  date: string;
  points: string[];
}

export interface Project {
  title: string;
  date: string;
  description: string;
  technologies: string[];
  link?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Publication {
  title: string;
  conference: string;
  date: string;
  link?: string;
}

export interface Achievement {
  title: string;
  description: string;
  icon?: LucideIcon;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  id: string;
  icon?: string; // 'aws' | 'generic'
}