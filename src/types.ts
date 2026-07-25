export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  image: string;
  github?: string;
  liveUrl?: string;
  features: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  category: string;
  imageUrl: string;
}

export interface Language {
  id: string;
  name: string;
  readRate: string;
  writeRate: string;
  speakingRate: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
  read?: boolean;
  emailStatus?: string;
  emailError?: string;
  hidden?: boolean;
}

export interface Bug {
  id: string;
  name: string;
  type: 'syntax' | 'null_ptr' | 'memory_leak' | 'infinite_loop';
  points: number;
  speed: number;
  x: number; // percentage (0 to 100)
  y: number; // percentage (-10 to 100)
  size: number; // px
  color: string;
  duration?: number; // fallback duration for CSS transition
}

export interface Skill {
  id: string;
  name: string;
  level: number;
  category: string;
}

