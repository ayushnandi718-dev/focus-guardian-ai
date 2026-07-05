import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { TimetableEntry, FocusSession, AppSettings } from '../types';
import { getCurrentEntry, getNextEntry, getRemainingTime, getProgress, DEFAULT_TIMETABLE } from '../utils/timetable';
import { getRandomMotivation, getSubjectMotivation } from '../utils/motivational';
import { getJeeCountdown } from '../utils/countdown';
import * as storeService from '../services/store';

interface AppContextType {
  currentEntry: TimetableEntry | null;
  nextEntry: TimetableEntry | null;
  remainingTime: string;
  progress: number;
  currentTime: Date;
  motivation: string;
  countdown: { days: number; label: string };
  focusSession: FocusSession;
  settings: AppSettings | null;
  showDistractionModal: boolean;
  distractionMessage: string;
  startFocusSession: (mode: 'pomodoro' | 'custom', duration: number) => void;
  stopFocusSession: () => void;
  pauseFocusSession: () => void;
  resumeFocusSession: () => void;
  dismissDistraction: () => void;
  snoozeDistraction: () => void;
  updateSettings: (updates: Partial<AppSettings>) => void;
  timetable: TimetableEntry[];
  updateTimetable: (t: TimetableEntry[]) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentEntry, setCurrentEntry] = useState<TimetableEntry | null>(null);
  const [nextEntry, setNextEntry] = useState<TimetableEntry | null>(null);
  const [remainingTime, setRemainingTime] = useState('00:00:00');
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [motivation, setMotivation] = useState('');
  const [countdown] = useState(getJeeCountdown());
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
  const [showDistractionModal, setShowDistractionModal] = useState(false);
  const [distractionMessage, setDistractionMessage] = useState('');
  const [focusSession, setFocusSession] = useState<FocusSession>({
    isActive: false,
    mode: 'pomodoro',
    duration: 1500,
    remaining: 1500,
    type: 'focus',
  });

  const focusIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const distractionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const snoozeCountRef = useRef(0);

  useEffect(() => {
    storeService.getSettings().then(setSettings);
    storeService.getTimetable().then((t) => {
      if (t.length === 0) {
        storeService.saveTimetable(DEFAULT_TIMETABLE);
        setTimetable(DEFAULT_TIMETABLE);
      } else {
        setTimetable(t);
      }
    });
    setMotivation(getRandomMotivation());
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);

      if (timetable.length > 0) {
        const current = getCurrentEntry(timetable);
        const next = getNextEntry(timetable);
        setCurrentEntry(current);
        setNextEntry(next);

        if (current) {
          setRemainingTime(getRemainingTime(current));
          setProgress(getProgress(current));
          storeService.updateWidget({
            subject: current.subject,
            countdown: getRemainingTime(current),
            progress: getProgress(current),
          });

          const storedHasShown = sessionStorage.getItem(`notified-${current.id}`);
          if (getProgress(current) > 85 && !storedHasShown) {
            sessionStorage.setItem(`notified-${current.id}`, 'true');
            storeService.showNotification(
              'Session Ending Soon',
              `${current.subject} ends in ${getRemainingTime(current)}`
            );
          }
        }
      }

      setMotivation(getRandomMotivation());
    }, 1000);

    return () => clearInterval(timer);
  }, [timetable]);

  useEffect(() => {
    if (focusSession.isActive && focusIntervalRef.current === null) {
      focusIntervalRef.current = setInterval(() => {
        setFocusSession((prev) => {
          if (prev.remaining <= 1) {
            if (focusIntervalRef.current) clearInterval(focusIntervalRef.current);
            focusIntervalRef.current = null;

            if (prev.type === 'focus') {
              storeService.showNotification('Focus Session Complete!', 'Great work! Time for a break.');
              storeService.speakText('Focus session complete. Take a break.', settings?.voice || '', settings?.voiceSpeed || 1);
              return { ...prev, remaining: 0, isActive: false };
            }
            return { ...prev, remaining: 0, isActive: false };
          }
          return { ...prev, remaining: prev.remaining - 1 };
        });
      }, 1000);
    }

    return () => {
      if (focusIntervalRef.current) {
        clearInterval(focusIntervalRef.current);
        focusIntervalRef.current = null;
      }
    };
  }, [focusSession.isActive, settings]);

  const checkDistraction = useCallback(async () => {
    if (!settings?.focusMode) return;
    if (showDistractionModal) return;
    if (!currentEntry || ['break', 'meal', 'routine'].includes(currentEntry.category)) return;

    const subjectMotivation = getSubjectMotivation(currentEntry.subject);
    setDistractionMessage(subjectMotivation);
    setShowDistractionModal(true);

    storeService.speakText(
      `Ayush, ${subjectMotivation}`,
      settings?.voice || '',
      settings?.voiceSpeed || 1
    );

    if (settings) {
      const newCount = (settings.distractionCount || 0) + 1;
      const newScore = Math.max(0, (settings.focusScore || 100) - 5);
      storeService.saveSettings({ ...settings, distractionCount: newCount, focusScore: newScore });
      setSettings({ ...settings, distractionCount: newCount, focusScore: newScore });
    }
  }, [settings, showDistractionModal, currentEntry]);

  const startFocusSession = useCallback((mode: 'pomodoro' | 'custom', duration: number) => {
    setFocusSession({
      isActive: true,
      mode,
      duration,
      remaining: duration,
      type: 'focus',
    });
  }, []);

  const stopFocusSession = useCallback(() => {
    setFocusSession((prev) => ({ ...prev, isActive: false, remaining: 0 }));
  }, []);

  const pauseFocusSession = useCallback(() => {
    setFocusSession((prev) => ({ ...prev, isActive: false }));
  }, []);

  const resumeFocusSession = useCallback(() => {
    setFocusSession((prev) => ({ ...prev, isActive: true }));
  }, []);

  const dismissDistraction = useCallback(() => {
    setShowDistractionModal(false);
    snoozeCountRef.current = 0;
    storeService.speakText('Great choice, Ayush. Keep going.', settings?.voice || '', settings?.voiceSpeed || 1);
  }, [settings]);

  const snoozeDistraction = useCallback(() => {
    setShowDistractionModal(false);
    snoozeCountRef.current += 1;
    const delay = snoozeCountRef.current > 2 ? 60000 : 120000;
    if (distractionTimeoutRef.current) clearTimeout(distractionTimeoutRef.current);
    distractionTimeoutRef.current = setTimeout(() => {
      checkDistraction();
    }, delay);
  }, [checkDistraction]);

  const updateSettings = useCallback(async (updates: Partial<AppSettings>) => {
    if (!settings) return;
    const newSettings = { ...settings, ...updates };
    await storeService.saveSettings(newSettings);
    setSettings(newSettings);
  }, [settings]);

  const updateTimetable = useCallback(async (t: TimetableEntry[]) => {
    await storeService.saveTimetable(t);
    setTimetable(t);
  }, []);

  // Check for schedule notifications every 30 seconds
  useEffect(() => {
    const checkSchedule = setInterval(() => {
      if (!timetable.length || !settings?.notificationsEnabled) return;

      const now = new Date();
      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      for (const entry of timetable) {
        const [startH, startM] = entry.startTime.split(':').map(Number);
        const startMinutes = startH * 60 + startM;
        const diff = startMinutes - currentMinutes;

        if (diff === 15 || diff === 10 || diff === 5) {
          storeService.showNotification(
            'Upcoming Schedule',
            `${entry.subject} starts in ${diff} minutes`
          );
        }
      }
    }, 30000);

    return () => clearInterval(checkSchedule);
  }, [timetable, settings]);

  return (
    <AppContext.Provider
      value={{
        currentEntry,
        nextEntry,
        remainingTime,
        progress,
        currentTime,
        motivation,
        countdown,
        focusSession,
        settings,
        showDistractionModal,
        distractionMessage,
        startFocusSession,
        stopFocusSession,
        pauseFocusSession,
        resumeFocusSession,
        dismissDistraction,
        snoozeDistraction,
        updateSettings,
        timetable,
        updateTimetable,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
