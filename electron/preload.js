const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  getSettings: () => ipcRenderer.invoke('get-settings'),
  setSettings: (settings) => ipcRenderer.invoke('set-settings', settings),
  getTimetable: () => ipcRenderer.invoke('get-timetable'),
  setTimetable: (timetable) => ipcRenderer.invoke('set-timetable', timetable),
  getTodos: () => ipcRenderer.invoke('get-todos'),
  setTodos: (todos) => ipcRenderer.invoke('set-todos', todos),
  getMistakes: () => ipcRenderer.invoke('get-mistakes'),
  setMistakes: (mistakes) => ipcRenderer.invoke('set-mistakes', mistakes),
  getStatistics: () => ipcRenderer.invoke('get-statistics'),
  setStatistics: (stats) => ipcRenderer.invoke('set-statistics', stats),
  getDistractionData: () => ipcRenderer.invoke('get-distraction-data'),
  speakText: (text, voice, speed) => ipcRenderer.invoke('speak-text', text, voice, speed),
  showNotification: (title, body) => ipcRenderer.invoke('show-notification', title, body),
  minimizeWindow: () => ipcRenderer.invoke('minimize-window'),
  maximizeWindow: () => ipcRenderer.invoke('maximize-window'),
  closeWindow: () => ipcRenderer.invoke('close-window'),
  updateWidget: (data) => ipcRenderer.invoke('update-widget', data),
  setAutoLaunch: (enable) => ipcRenderer.invoke('set-auto-launch', enable),
  onFocusModeChanged: (callback) => {
    ipcRenderer.on('focus-mode-changed', (_event, value) => callback(value));
  },
});
