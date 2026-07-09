/**
 * Types for the portfolio application.
 */

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  problemSolved: string;
  technologies: string[];
  features: string[];
  contribution: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  duration: string;
  responsibilities: string[];
  technologies: string[];
  achievements?: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  grade: string;
  details?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  details?: string;
}

export interface Achievement {
  title: string;
  issuer: string;
  date: string;
  description: string;
  type: 'hackathon' | 'publication' | 'award';
}
