/// <reference types="vite/client" />

interface Window {
  electronAPI: {
    getSettings: () => Promise<any>;
    setSettings: (settings: any) => Promise<boolean>;
    getTimetable: () => Promise<any[]>;
    setTimetable: (timetable: any[]) => Promise<boolean>;
    getTodos: () => Promise<any[]>;
    setTodos: (todos: any[]) => Promise<boolean>;
    getMistakes: () => Promise<any[]>;
    setMistakes: (mistakes: any[]) => Promise<boolean>;
    getStatistics: () => Promise<any>;
    setStatistics: (stats: any) => Promise<boolean>;
    getDistractionData: () => Promise<any>;
    speakText: (text: string, voice: string, speed: number) => Promise<boolean>;
    showNotification: (title: string, body: string) => Promise<boolean>;
    minimizeWindow: () => Promise<void>;
    maximizeWindow: () => Promise<void>;
    closeWindow: () => Promise<void>;
    updateWidget: (data: any) => Promise<boolean>;
    setAutoLaunch: (enable: boolean) => Promise<boolean>;
    onFocusModeChanged: (callback: (value: boolean) => void) => void;
  };
}
