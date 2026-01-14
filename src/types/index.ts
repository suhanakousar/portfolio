export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveLink?: string;
  githubLink?: string;
  category: 'web' | '3d' | 'ai' | 'all';
}

export interface TimelineItem {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
}

export interface Skill {
  name: string;
  percentage: number;
}

export interface Certificate {
  title: string;
  issuer: string;
  year: string;
}

export interface LanguageSkill {
  language: string;
  level: number;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface ChatMessage {
  id?: number;
  content: string;
  isUser: boolean;
  timestamp?: string;
}

export interface CursorPosition {
  x: number;
  y: number;
}

export type ThemeMode = 'dark' | 'light';
export type CursorVariant = 'default' | 'text' | 'link' | 'button';
