# Focus Guardian AI

A premium Windows desktop application designed to help JEE aspirants avoid distractions and stay on schedule. Built with Electron, React, TypeScript, and Tailwind CSS with a cyberpunk aesthetic.

## Features

- **Smart Dashboard** - Real-time view of current subject, remaining time, daily progress, and study streak
- **Timetable Engine** - Automatically switches subjects based on your daily schedule
- **Distraction Detection** - Monitors active applications and browser tabs for distracting content
- **Focus Interruption** - Full-screen motivational modal with sound and vibration effects
- **Voice Reminders** - Windows TTS integration for spoken reminders
- **Focus Timer** - Pomodoro timer with 25/5, 50/10, and 90/15 presets
- **Desktop Notifications** - Schedule-based reminders at 15, 10, and 5 minutes before each session
- **Always-On-Top Widget** - Floating widget showing current subject and countdown
- **Statistics** - Study hours tracking, focus score, distraction count with charts
- **Streak System** - Track daily consistency with achievements
- **To-Do List** - Task management with priorities and recurring tasks
- **Mistake Notebook** - Log mistakes by subject with revision scheduling
- **Countdown Cards** - Track JEE Main, JEE Advanced, and WBJEE countdowns
- **System Tray** - Runs in background with quick controls
- **Custom Title Bar** - Frameless window with custom controls
- **Splash Screen** - Beautiful loading animation on startup

## Tech Stack

| Technology | Purpose |
|---|---|
| Electron | Desktop shell |
| React 18 | UI framework |
| TypeScript | Type safety |
| Vite | Build tool |
| Tailwind CSS | Styling |
| Framer Motion | Animations |
| Recharts | Charts |
| Lucide React | Icons |
| Electron Store | Persistent storage |

## Getting Started

### Prerequisites

- Node.js 18+
- npm 8+

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd focus-guardian-ai

# Install dependencies
npm install --legacy-peer-deps

# Run in development mode
npm run dev

# Build for production
npm run build
```

### Development

The application has two main processes:

1. **Renderer** (React app): Runs on `http://localhost:5173` in dev mode
2. **Main** (Electron): Launches the Electron window and handles system integration

Run `npm run dev` to start both processes concurrently.

### Build

```bash
npm run build
```

This will:
1. Build the Vite React app to `dist/`
2. Package the Electron app using electron-builder

## Project Structure

```
focus-guardian-ai/
├── electron/
│   ├── main.js          # Electron main process
│   └── preload.js       # Preload script with context bridge
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/           # Page components
│   ├── hooks/           # Custom React hooks
│   ├── services/        # Electron store service
│   ├── utils/           # Utility functions
│   ├── types/           # TypeScript type definitions
│   ├── contexts/        # React context providers
│   ├── styles/          # Global styles
│   ├── App.tsx          # Root application component
│   └── main.tsx         # Entry point
├── public/              # Static assets
├── dist/                # Build output
└── package.json
```

## Configuration

### Timetable

The default timetable includes Ayush Nandi's daily schedule:
- Wake up at 6:00 AM
- Physics, Chemistry, and Mathematics live classes
- Homework, revision, and practice sessions
- Coding practice
- Dinner at 8:45 PM
- Sleep by 10:00 PM

### Blocked Applications

By default monitors: Chrome, Edge, Firefox, Brave, Opera

### Blocked Websites

By default blocks: Instagram, YouTube, Facebook, Reddit, Twitter/X, 9GAG

## License

MIT
