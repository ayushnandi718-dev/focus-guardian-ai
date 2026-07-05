export interface TimetableEntry {
  id: string;
  startTime: string;
  endTime: string;
  subject: string;
  category: 'class' | 'study' | 'break' | 'revision' | 'practice' | 'coding' | 'meal' | 'routine';
  icon: string;
}

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  subject?: string;
  recurring: boolean;
  createdAt: string;
  order: number;
}

export interface Mistake {
  id: string;
  subject: string;
  topic: string;
  mistake: string;
  solution: string;
  revisionDate: string;
  createdAt: string;
}

export interface StudySession {
  date: string;
  hours: number;
  subject: string;
  distractions: number;
  score: number;
}

export interface DailyStats {
  date: string;
  totalHours: number;
  focusScore: number;
  distractionCount: number;
  subjects: { name: string; hours: number }[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  progress: number;
}

export interface AppSettings {
  theme: 'dark' | 'light';
  voice: string;
  voiceSpeed: number;
  notificationsEnabled: boolean;
  autoLaunch: boolean;
  focusMode: boolean;
  blockedApps: string[];
  blockedWebsites: string[];
  studyHours: number;
  distractionCount: number;
  focusScore: number;
  streak: number;
  lastStudyDate: string | null;
  totalDaysCompleted: number;
  achievements: string[];
}

export interface FocusSession {
  isActive: boolean;
  mode: 'pomodoro' | 'custom';
  duration: number;
  remaining: number;
  type: 'focus' | 'break';
}

export interface DistractionEvent {
  timestamp: string;
  appName?: string;
  website?: string;
  duration: number;
}

export type PageView = 
  | 'dashboard'
  | 'focus-timer'
  | 'statistics'
  | 'todos'
  | 'mistakes'
  | 'countdown'
  | 'settings'
  | 'timetable';
