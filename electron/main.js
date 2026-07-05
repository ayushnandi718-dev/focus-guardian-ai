const { app, BrowserWindow, Tray, Menu, ipcMain, Notification, nativeImage, screen } = require('electron');
const path = require('path');
const fs = require('fs');
const Store = require('electron-store');

const store = new Store({
  schema: {
    settings: {
      type: 'object',
      default: {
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
      },
    },
    timetable: {
      type: 'array',
      default: [],
    },
    todos: {
      type: 'array',
      default: [],
    },
    mistakes: {
      type: 'array',
      default: [],
    },
    statistics: {
      type: 'object',
      default: {
        dailyHours: [],
        weeklyHours: [],
        monthlyHours: [],
        appUsage: {},
        websiteUsage: {},
        focusHistory: [],
      },
    },
  },
});

let mainWindow = null;
let tray = null;
let splashWindow = null;
let widgetWindow = null;
let isQuitting = false;

function createSplashWindow() {
  splashWindow = new BrowserWindow({
    width: 500,
    height: 400,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    resizable: false,
    skipTaskbar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  const splashHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          background: transparent;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100vh;
          font-family: 'Inter', sans-serif;
          overflow: hidden;
        }
        .splash {
          background: rgba(10, 10, 15, 0.95);
          border-radius: 24px;
          padding: 48px;
          text-align: center;
          border: 1px solid rgba(0, 212, 255, 0.3);
          box-shadow: 0 0 40px rgba(0, 212, 255, 0.1), 0 8px 32px rgba(0,0,0,0.5);
          backdrop-filter: blur(20px);
        }
        .logo {
          width: 80px;
          height: 80px;
          margin: 0 auto 24px;
          background: linear-gradient(135deg, #00d4ff, #7c3aed, #ec4899);
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: pulse 1.5s ease-in-out infinite;
          box-shadow: 0 0 30px rgba(0, 212, 255, 0.3);
        }
        .logo svg { width: 48px; height: 48px; color: white; }
        h1 {
          color: #fff;
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 8px;
          background: linear-gradient(135deg, #00d4ff, #7c3aed);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        p {
          color: rgba(255,255,255,0.6);
          font-size: 14px;
          margin-bottom: 24px;
        }
        .loader {
          width: 200px;
          height: 2px;
          background: rgba(255,255,255,0.1);
          border-radius: 2px;
          margin: 0 auto;
          overflow: hidden;
        }
        .loader-bar {
          width: 40%;
          height: 100%;
          background: linear-gradient(90deg, #00d4ff, #7c3aed, #ec4899);
          border-radius: 2px;
          animation: load 1.5s ease-in-out infinite;
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        @keyframes load {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(350%); }
        }
      </style>
    </head>
    <body>
      <div class="splash">
        <div class="logo">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2L2 7l10 5 10-5-10-5z"/>
            <path d="M2 17l10 5 10-5"/>
            <path d="M2 12l10 5 10-5"/>
          </svg>
        </div>
        <h1>Focus Guardian AI</h1>
        <p>Loading your focus environment...</p>
        <div class="loader"><div class="loader-bar"></div></div>
      </div>
    </body>
    </html>
  `;

  splashWindow.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(splashHtml)}`);
  splashWindow.center();
  splashWindow.show();
}

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 700,
    frame: false,
    backgroundColor: '#0a0a0f',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false,
      preload: path.join(__dirname, 'preload.js'),
    },
    show: false,
  });

  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools({ mode: 'detach' });
  } else {
    mainWindow.loadFile(path.join(__dirname, '../dist/index.html'));
  }

  mainWindow.once('ready-to-show', () => {
    if (splashWindow && !splashWindow.isDestroyed()) {
      splashWindow.close();
    }
    mainWindow.show();
    mainWindow.focus();
  });

  // Fallback: close splash after 15s if ready-to-show never fires
  setTimeout(() => {
    if (splashWindow && !splashWindow.isDestroyed()) {
      splashWindow.close();
    }
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.show();
      mainWindow.focus();
    }
  }, 15000);

  mainWindow.on('close', (e) => {
    if (!isQuitting) {
      e.preventDefault();
      mainWindow.hide();
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  return mainWindow;
}

function createTray() {
  const iconSize = 16;
  const canvas = nativeImage.createEmpty();

  const trayIcon = nativeImage.createFromDataURL(
    `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAAbwAAAG8B8aLcQwAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAAEoSURBVDiNpZMxTsNAEEX/rNeOAwUlHVdA4gJcAokLUNDRcAQkLkCBaOgouQIVHZyAgoKSK0QiJI5jr3cohuxarJOU/NJo5s+b2dEuqcpJUZQ3AL4BzNXsJ4CrJEluAeC2rutLADe1kS8AqKq6EBEys4jIq9feRGS5WCzOZ2b7CdM0PRcRM7tKKb2IyHuapl+9g4jIeZ7nt0mSfH+BJEnuiqJ4EpEdEdkSkQ2Aqx+BiIyapiEiY2Y+B3CQZdkLgK7r3vcBRORis9k8Zln23vUAM5um6QMAZVk+ZlkWAKAsy0cRmXYBEdkC+CiK4qmu6ycAYWaY2buZPQH4zPP8oOu6DwBm9g7gHF3YzN4A7IrIBMBb13VfAH4B/APrX14Bi2vE1AAAAABJRU5ErkJggg==`
  );

  tray = new Tray(trayIcon);
  tray.setToolTip('Focus Guardian AI');

  const contextMenu = Menu.buildFromTemplate([
    {
      label: 'Open Dashboard',
      click: () => {
        if (mainWindow) {
          mainWindow.show();
          mainWindow.focus();
        } else {
          createMainWindow();
        }
      },
    },
    { type: 'separator' },
    {
      label: 'Focus Mode',
      type: 'checkbox',
      checked: store.get('settings.focusMode'),
      click: (item) => {
        store.set('settings.focusMode', item.checked);
        if (mainWindow) {
          mainWindow.webContents.send('focus-mode-changed', item.checked);
        }
      },
    },
    { type: 'separator' },
    {
      label: 'Pause Guardian',
      enabled: false,
      id: 'pause',
    },
    { type: 'separator' },
    {
      label: 'Exit',
      click: () => {
        isQuitting = true;
        app.quit();
      },
    },
  ]);

  tray.setContextMenu(contextMenu);
  tray.on('double-click', () => {
    if (mainWindow) {
      mainWindow.show();
      mainWindow.focus();
    } else {
      createMainWindow();
    }
  });
}

function createWidgetWindow() {
  widgetWindow = new BrowserWindow({
    width: 280,
    height: 120,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  const widgetHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          background: transparent;
          font-family: 'Inter', sans-serif;
          user-select: none;
          -webkit-app-region: drag;
        }
        .widget {
          background: rgba(10, 10, 15, 0.85);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(0, 212, 255, 0.2);
          border-radius: 16px;
          padding: 16px;
          margin: 4px;
          box-shadow: 0 0 20px rgba(0, 212, 255, 0.1);
        }
        .subject {
          color: #00d4ff;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 4px;
        }
        .timer {
          color: rgba(255,255,255,0.7);
          font-size: 12px;
        }
        .progress {
          margin-top: 8px;
          height: 3px;
          background: rgba(255,255,255,0.1);
          border-radius: 2px;
          overflow: hidden;
        }
        .progress-bar {
          height: 100%;
          background: linear-gradient(90deg, #00d4ff, #7c3aed);
          border-radius: 2px;
          width: 0%;
          transition: width 1s ease;
        }
      </style>
    </head>
    <body>
      <div class="widget">
        <div class="subject" id="subject">Loading...</div>
        <div class="timer" id="timer">--:--:--</div>
        <div class="progress"><div class="progress-bar" id="progressBar"></div></div>
      </div>
    </body>
    </html>
  `;

  widgetWindow.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(widgetHtml)}`);

  const displays = screen.getAllDisplays();
  const primaryDisplay = displays[0];
  const { width, height } = primaryDisplay.workAreaSize;
  widgetWindow.setPosition(width - 300, 80);
  widgetWindow.show();
}

ipcMain.handle('get-settings', () => {
  return store.get('settings');
});

ipcMain.handle('set-settings', (_event, settings) => {
  store.set('settings', settings);
  return true;
});

ipcMain.handle('get-timetable', () => {
  return store.get('timetable');
});

ipcMain.handle('set-timetable', (_event, timetable) => {
  store.set('timetable', timetable);
  return true;
});

ipcMain.handle('get-todos', () => {
  return store.get('todos');
});

ipcMain.handle('set-todos', (_event, todos) => {
  store.set('todos', todos);
  return true;
});

ipcMain.handle('get-mistakes', () => {
  return store.get('mistakes');
});

ipcMain.handle('set-mistakes', (_event, mistakes) => {
  store.set('mistakes', mistakes);
  return true;
});

ipcMain.handle('get-statistics', () => {
  return store.get('statistics');
});

ipcMain.handle('set-statistics', (_event, stats) => {
  store.set('statistics', stats);
  return true;
});

ipcMain.handle('get-distraction-data', () => {
  return {
    blockedApps: store.get('settings.blockedApps'),
    blockedWebsites: store.get('settings.blockedWebsites'),
    focusMode: store.get('settings.focusMode'),
  };
});

ipcMain.handle('speak-text', (_event, text, voice, speed) => {
  const { exec } = require('child_process');
  const psScript = `
    $voice = New-Object -ComObject SAPI.SpVoice;
    $voice.Rate = ${Math.round((speed - 1) * 10)};
    try {
      $voice.Voice = $voice.GetVoices().Item("${voice}");
    } catch {}
    $voice.Speak("${text.replace(/"/g, '`"')}");
  `;
  exec(`powershell -Command "${psScript.replace(/"/g, '\\"').replace(/\n/g, ' ')}"`, (err) => {
    if (err) console.error('TTS error:', err);
  });
  return true;
});

ipcMain.handle('show-notification', (_event, title, body) => {
  if (Notification.isSupported()) {
    const notif = new Notification({ title, body });
    notif.show();
  }
  return true;
});

ipcMain.handle('minimize-window', () => {
  if (mainWindow) mainWindow.minimize();
  return true;
});

ipcMain.handle('maximize-window', () => {
  if (mainWindow) {
    if (mainWindow.isMaximized()) {
      mainWindow.unmaximize();
    } else {
      mainWindow.maximize();
    }
  }
  return true;
});

ipcMain.handle('close-window', () => {
  if (mainWindow) mainWindow.hide();
  return true;
});

ipcMain.handle('update-widget', (_event, data) => {
  if (widgetWindow && !widgetWindow.isDestroyed()) {
    widgetWindow.webContents.executeJavaScript(`
      document.getElementById('subject').textContent = '${data.subject || 'Focus Time'}';
      document.getElementById('timer').textContent = '${data.countdown || '--:--:--'}';
      document.getElementById('progressBar').style.width = '${data.progress || 0}%';
    `);
  }
  return true;
});

function setAutoLaunch(enable) {
  // Method 1: Electron's built-in login item settings
  try {
    const exePath = app.getPath('exe');
    app.setLoginItemSettings({
      openAtLogin: enable,
      path: exePath,
      args: ['--hidden'],
    });
  } catch (e) {
    console.error('Electron auto-launch failed:', e);
  }

  // Method 2: Windows Registry (HKLM\Software\Microsoft\Windows\CurrentVersion\Run)
  // This is more reliable for development/unpackaged apps
  try {
    const { execSync } = require('child_process');
    const appPath = app.getPath('exe');
    const regKey = 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run';
    const regName = 'FocusGuardianAI';

    if (enable) {
      const args = app.isPackaged ? '' : ' --hidden';
      execSync(
        `REG ADD "${regKey}" /V "${regName}" /t REG_SZ /F /D "${appPath}${args}"`,
        { stdio: 'ignore', timeout: 5000 }
      );
    } else {
      execSync(
        `REG DELETE "${regKey}" /V "${regName}" /F`,
        { stdio: 'ignore', timeout: 5000 }
      );
    }
  } catch (e) {
    // Registry method may fail if not on Windows or no permissions
    console.error('Registry auto-launch error:', e.message);
  }
}

ipcMain.handle('set-auto-launch', (_event, enable) => {
  setAutoLaunch(enable);
  store.set('settings.autoLaunch', enable);
  return true;
});

const isHiddenLaunch = process.argv.includes('--hidden');

// Register auto-start on first run (if not already set)
function ensureAutoLaunch() {
  const autoLaunched = store.get('settings.autoLaunch');
  if (autoLaunched) {
    setAutoLaunch(true);
  }
}

app.whenReady().then(() => {
  ensureAutoLaunch();

  createSplashWindow();
  createTray();
  createWidgetWindow();

  if (!isHiddenLaunch) {
    createMainWindow();
  } else {
    setTimeout(() => {
      if (splashWindow && !splashWindow.isDestroyed()) {
        splashWindow.close();
      }
    }, 2000);
  }
});

app.on('before-quit', () => {
  isQuitting = true;
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (mainWindow === null) {
    createMainWindow();
  } else {
    mainWindow.show();
  }
});
