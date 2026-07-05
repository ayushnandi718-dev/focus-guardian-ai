import { AppSettings, TimetableEntry, Todo, Mistake, DailyStats } from '../types';

const api = window.electronAPI;

export async function getSettings(): Promise<AppSettings> {
  if (!api) return getDefaultSettings();
  try {
    return await api.getSettings();
  } catch {
    return getDefaultSettings();
  }
}

export async function saveSettings(settings: AppSettings): Promise<boolean> {
  if (!api) return false;
  try {
    return await api.setSettings(settings);
  } catch {
    return false;
  }
}

export async function getTimetable(): Promise<TimetableEntry[]> {
  if (!api) return [];
  try {
    return await api.getTimetable();
  } catch {
    return [];
  }
}

export async function saveTimetable(timetable: TimetableEntry[]): Promise<boolean> {
  if (!api) return false;
  try {
    return await api.setTimetable(timetable);
  } catch {
    return false;
  }
}

export async function getTodos(): Promise<Todo[]> {
  if (!api) return [];
  try {
    return await api.getTodos();
  } catch {
    return [];
  }
}

export async function saveTodos(todos: Todo[]): Promise<boolean> {
  if (!api) return false;
  try {
    return await api.setTodos(todos);
  } catch {
    return false;
  }
}

export async function getMistakes(): Promise<Mistake[]> {
  if (!api) return [];
  try {
    return await api.getMistakes();
  } catch {
    return [];
  }
}

export async function saveMistakes(mistakes: Mistake[]): Promise<boolean> {
  if (!api) return false;
  try {
    return await api.setMistakes(mistakes);
  } catch {
    return false;
  }
}

export async function getStatistics(): Promise<{ dailyHours: DailyStats[] }> {
  if (!api) return { dailyHours: [] };
  try {
    return await api.getStatistics();
  } catch {
    return { dailyHours: [] };
  }
}

export async function saveStatistics(stats: any): Promise<boolean> {
  if (!api) return false;
  try {
    return await api.setStatistics(stats);
  } catch {
    return false;
  }
}

function getDefaultSettings(): AppSettings {
  return {
    theme: 'dark',
    voice: 'Microsoft Zira Desktop',
    voiceSpeed: 1,
    notificationsEnabled: true,
    autoLaunch: true,
    focusMode: false,
    blockedApps: ['chrome.exe', 'msedge.exe', 'firefox.exe', 'brave.exe', 'opera.exe'],
    blockedWebsites: ['instagram.com', 'youtube.com', 'facebook.com', 'reddit.com', 'twitter.com', 'x.com', '9gag.com'],
    studyHours: 0,
    distractionCount: 0,
    focusScore: 100,
    streak: 0,
    lastStudyDate: null,
    totalDaysCompleted: 0,
    achievements: [],
  };
}

export async function speakText(text: string, voice?: string, speed?: number): Promise<boolean> {
  if (!api) return false;
  try {
    return await api.speakText(text, voice || 'Microsoft Zira Desktop', speed || 1);
  } catch {
    return false;
  }
}

export async function showNotification(title: string, body: string): Promise<boolean> {
  if (!api) return false;
  try {
    return await api.showNotification(title, body);
  } catch {
    return false;
  }
}

export async function updateWidget(data: { subject: string; countdown: string; progress: number }): Promise<boolean> {
  if (!api) return false;
  try {
    return await api.updateWidget(data);
  } catch {
    return false;
  }
}

export async function getDistractionData(): Promise<any> {
  if (!api) return {};
  try {
    return await api.getDistractionData();
  } catch {
    return {};
  }
}
