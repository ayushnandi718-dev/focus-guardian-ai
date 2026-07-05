import { TimetableEntry } from '../types';

export const DEFAULT_TIMETABLE: TimetableEntry[] = [
  { id: '1', startTime: '06:00', endTime: '06:20', subject: 'Wake Up', category: 'routine', icon: 'Sun' },
  { id: '2', startTime: '06:20', endTime: '06:50', subject: 'Morning Revision', category: 'revision', icon: 'BookOpen' },
  { id: '3', startTime: '06:50', endTime: '07:15', subject: 'Breakfast', category: 'meal', icon: 'Coffee' },
  { id: '4', startTime: '07:15', endTime: '08:00', subject: 'Question Practice', category: 'practice', icon: 'Pencil' },
  { id: '5', startTime: '08:15', endTime: '11:00', subject: 'Physics Live Class', category: 'class', icon: 'Atom' },
  { id: '6', startTime: '11:00', endTime: '11:15', subject: 'Break', category: 'break', icon: 'Coffee' },
  { id: '7', startTime: '11:15', endTime: '13:00', subject: 'Chemistry Live Class', category: 'class', icon: 'Flask' },
  { id: '8', startTime: '13:00', endTime: '13:25', subject: 'Bath + Lunch', category: 'meal', icon: 'Utensils' },
  { id: '9', startTime: '13:25', endTime: '16:00', subject: 'Mathematics Live Class', category: 'class', icon: 'Sigma' },
  { id: '10', startTime: '16:00', endTime: '16:30', subject: 'Rest', category: 'break', icon: 'Coffee' },
  { id: '11', startTime: '16:30', endTime: '17:30', subject: "Today's Homework", category: 'study', icon: 'BookOpen' },
  { id: '12', startTime: '17:45', endTime: '18:30', subject: 'Revision', category: 'revision', icon: 'RefreshCw' },
  { id: '13', startTime: '18:30', endTime: '19:15', subject: 'Coding', category: 'coding', icon: 'Code' },
  { id: '14', startTime: '19:15', endTime: '19:45', subject: 'LinkedIn + Instagram Work', category: 'practice', icon: 'Globe' },
  { id: '15', startTime: '19:45', endTime: '20:45', subject: 'Mixed Question Practice', category: 'practice', icon: 'Pencil' },
  { id: '16', startTime: '20:45', endTime: '21:30', subject: 'Dinner', category: 'meal', icon: 'Utensils' },
  { id: '17', startTime: '21:30', endTime: '22:00', subject: 'Formula Revision', category: 'revision', icon: 'BookOpen' },
];

export function getCurrentEntry(timetable: TimetableEntry[]): TimetableEntry | null {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  for (const entry of timetable) {
    const [startH, startM] = entry.startTime.split(':').map(Number);
    const [endH, endM] = entry.endTime.split(':').map(Number);
    const startMinutes = startH * 60 + startM;
    const endMinutes = endH * 60 + endM;

    if (currentMinutes >= startMinutes && currentMinutes < endMinutes) {
      return entry;
    }
  }
  return null;
}

export function getNextEntry(timetable: TimetableEntry[]): TimetableEntry | null {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();

  let next: TimetableEntry | null = null;
  let minDiff = Infinity;

  for (const entry of timetable) {
    const [startH, startM] = entry.startTime.split(':').map(Number);
    const startMinutes = startH * 60 + startM;
    const diff = startMinutes - currentMinutes;

    if (diff > 0 && diff < minDiff) {
      minDiff = diff;
      next = entry;
    }
  }
  return next;
}

export function getRemainingTime(entry: TimetableEntry): string {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const [endH, endM] = entry.endTime.split(':').map(Number);
  const endMinutes = endH * 60 + endM;
  const diff = endMinutes - currentMinutes;

  if (diff <= 0) return '00:00:00';
  const h = Math.floor(diff / 60);
  const m = diff % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:00`;
}

export function getProgress(entry: TimetableEntry): number {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const [startH, startM] = entry.startTime.split(':').map(Number);
  const [endH, endM] = entry.endTime.split(':').map(Number);
  const startMinutes = startH * 60 + startM;
  const endMinutes = endH * 60 + endM;
  const total = endMinutes - startMinutes;
  const elapsed = currentMinutes - startMinutes;
  return Math.min(100, Math.max(0, (elapsed / total) * 100));
}

export function getTimeUntilNext(entry: TimetableEntry): string {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const [startH, startM] = entry.startTime.split(':').map(Number);
  const startMinutes = startH * 60 + startM;
  const diff = startMinutes - currentMinutes;

  if (diff <= 0) return '00:00';
  const h = Math.floor(diff / 60);
  const m = diff % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function formatTimeDisplay(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function isStudySession(entry: TimetableEntry): boolean {
  return !['break', 'meal', 'routine'].includes(entry.category);
}
