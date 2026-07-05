import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Square, RotateCcw, Coffee } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export default function FocusTimerPage() {
  const { focusSession, startFocusSession, stopFocusSession, pauseFocusSession, resumeFocusSession } = useApp();
  const [customMinutes, setCustomMinutes] = useState(25);

  const formatTime = (seconds: number): string => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const progress = focusSession.duration > 0
    ? ((focusSession.duration - focusSession.remaining) / focusSession.duration) * 100
    : 0;

  const circumference = 2 * Math.PI * 160;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const presets = [
    { name: 'Pomodoro', minutes: 25, label: '25 min' },
    { name: 'Deep Focus', minutes: 50, label: '50 min' },
    { name: 'Extended', minutes: 90, label: '90 min' },
    { name: 'Quick', minutes: 10, label: '10 min' },
  ];

  const handleStartCustom = () => {
    startFocusSession('custom', customMinutes * 60);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full overflow-y-auto p-6"
    >
      <h1 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyber-blue/20 to-cyber-purple/20 border border-cyber-blue/20 flex items-center justify-center">
          <Coffee size={18} className="text-cyber-blue" />
        </div>
        Focus Timer
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Timer */}
        <div className="card p-8 flex flex-col items-center">
          <div className="relative w-80 h-80 mb-8">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 350 350">
              <circle
                cx="175"
                cy="175"
                r="160"
                fill="none"
                stroke="rgba(255,255,255,0.03)"
                strokeWidth="8"
              />
              <motion.circle
                cx="175"
                cy="175"
                r="160"
                fill="none"
                stroke="url(#timerGradient2)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                initial={false}
                animate={{ strokeDashoffset }}
                transition={{ duration: 0.5, ease: 'easeInOut' }}
              />
              <defs>
                <linearGradient id="timerGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#00d4ff" />
                  <stop offset="50%" stopColor="#7c3aed" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-6xl font-bold font-mono bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink bg-clip-text text-transparent">
                {formatTime(focusSession.remaining)}
              </span>
              <span className="text-sm text-white/40 mt-3">
                {focusSession.isActive
                  ? focusSession.type === 'focus'
                    ? 'Focus Mode'
                    : 'Break Time'
                  : 'Ready'}
              </span>
            </div>
          </div>

          <div className="flex gap-4">
            {!focusSession.isActive ? (
              focusSession.remaining > 0 ? (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => startFocusSession('custom', focusSession.remaining)}
                  className="btn-primary flex items-center gap-2 px-8 py-3"
                >
                  <Play size={18} />
                  Resume
                </motion.button>
              ) : null
            ) : (
              <>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={pauseFocusSession}
                  className="btn-secondary flex items-center gap-2 px-6 py-3"
                >
                  <Pause size={18} />
                  Pause
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={stopFocusSession}
                  className="px-6 py-3 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 font-medium flex items-center gap-2 hover:bg-red-500/30 transition-colors"
                >
                  <Square size={18} />
                  Stop
                </motion.button>
              </>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-6">
          <div className="card p-6">
            <h3 className="text-sm font-semibold text-white/70 mb-4">Quick Presets</h3>
            <div className="grid grid-cols-2 gap-3">
              {presets.map((preset) => (
                <motion.button
                  key={preset.name}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => startFocusSession('pomodoro', preset.minutes * 60)}
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyber-blue/30 transition-all text-center"
                >
                  <div className="text-lg font-bold text-white">{preset.label}</div>
                  <div className="text-xs text-white/40 mt-1">{preset.name}</div>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-sm font-semibold text-white/70 mb-4">Custom Timer</h3>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <input
                  type="number"
                  min={1}
                  max={180}
                  value={customMinutes}
                  onChange={(e) => setCustomMinutes(Number(e.target.value))}
                  className="input-field text-center text-xl font-mono"
                />
                <div className="text-xs text-white/40 text-center mt-1">minutes</div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleStartCustom}
                className="btn-primary flex items-center gap-2 px-6 py-3"
              >
                <Play size={16} />
                Start
              </motion.button>
            </div>
          </div>

          <div className="card p-6">
            <h3 className="text-sm font-semibold text-white/70 mb-2">Tips</h3>
            <ul className="space-y-2 text-sm text-white/50">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-cyber-blue" />
                Take a 5-minute break between sessions
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-cyber-purple" />
                Stay hydrated during breaks
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-cyber-pink" />
                Adjust timer length to your focus span
              </li>
            </ul>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
