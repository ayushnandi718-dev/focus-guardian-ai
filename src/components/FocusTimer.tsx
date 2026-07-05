import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Square, RotateCcw } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export default function FocusTimer() {
  const { focusSession, startFocusSession, stopFocusSession, pauseFocusSession, resumeFocusSession } = useApp();

  const formatTime = (seconds: number): string => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const progress = focusSession.duration > 0
    ? ((focusSession.duration - focusSession.remaining) / focusSession.duration) * 100
    : 0;

  const circumference = 2 * Math.PI * 120;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  const timerModes = [
    { label: '25/5', duration: 1500, name: 'Pomodoro' },
    { label: '50/10', duration: 3000, name: 'Deep Focus' },
    { label: '90/15', duration: 5400, name: 'Extended' },
  ];

  return (
    <div className="card p-6">
      <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-cyber-blue shadow-lg shadow-cyber-blue" />
        Focus Timer
      </h2>

      <div className="flex flex-col items-center">
        <div className="relative w-64 h-64 mb-6">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 260 260">
            <circle
              cx="130"
              cy="130"
              r="120"
              fill="none"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="6"
            />
            <motion.circle
              cx="130"
              cy="130"
              r="120"
              fill="none"
              stroke="url(#timerGradient)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              initial={false}
              animate={{ strokeDashoffset }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
            />
            <defs>
              <linearGradient id="timerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#00d4ff" />
                <stop offset="50%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-5xl font-bold font-mono bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink bg-clip-text text-transparent">
              {formatTime(focusSession.remaining)}
            </span>
            <span className="text-sm text-white/40 mt-2">
              {focusSession.isActive ? 'Focusing...' : 'Ready to focus'}
            </span>
          </div>
        </div>

        {!focusSession.isActive && focusSession.remaining === 0 && (
          <div className="flex gap-3 mb-6">
            {timerModes.map((mode) => (
              <motion.button
                key={mode.duration}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => startFocusSession('pomodoro', mode.duration)}
                className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium hover:bg-white/10 transition-colors"
              >
                {mode.label}
                <span className="block text-[10px] text-white/40">{mode.name}</span>
              </motion.button>
            ))}
          </div>
        )}

        <div className="flex gap-3">
          {!focusSession.isActive ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => startFocusSession('pomodoro', focusSession.duration || 1500)}
              className="btn-primary flex items-center gap-2"
            >
              <Play size={16} />
              Start Focus
            </motion.button>
          ) : (
            <>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={pauseFocusSession}
                className="btn-secondary flex items-center gap-2"
              >
                <Pause size={16} />
                Pause
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={stopFocusSession}
                className="px-4 py-2 rounded-xl bg-red-500/20 border border-red-500/30 text-red-400 font-medium text-sm flex items-center gap-2 hover:bg-red-500/30 transition-colors"
              >
                <Square size={16} />
                Stop
              </motion.button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
