export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  bullets: string[];
}

export interface Experience {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  bullets: string[];
}

export interface Patent {
  title: string;
  description: string;
}

export interface Certificate {
  name: string;
}

export interface Education {
  institution: string;
  location: string;
  degree: string;
  period: string;
  grade?: string;
}
