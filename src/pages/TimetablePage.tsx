import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Edit2,
  Check,
  X,
  Sun,
  Coffee,
  BookOpen,
  Pencil,
  Atom,
  Beaker,
  Sigma,
  Code,
  Globe,
  RefreshCw,
  Utensils,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import { TimetableEntry } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { DEFAULT_TIMETABLE } from '../utils/timetable';

const iconMap: Record<string, React.ElementType> = {
  Sun, Coffee, BookOpen, Pencil, Atom, Beaker, Sigma, Code, Globe, RefreshCw, Utensils,
};

const categoryColors: Record<string, string> = {
  routine: 'text-amber-400',
  revision: 'text-cyan-400',
  meal: 'text-orange-400',
  practice: 'text-emerald-400',
  class: 'text-cyber-blue',
  break: 'text-white/40',
  study: 'text-violet-400',
  coding: 'text-pink-400',
};

export default function TimetablePage() {
  const { timetable, updateTimetable, currentEntry } = useApp();
  const [editing, setEditing] = useState(false);
  const [localTimetable, setLocalTimetable] = useState<TimetableEntry[]>(timetable);

  const handleSave = () => {
    updateTimetable(localTimetable);
    setEditing(false);
  };

  const handleReset = () => {
    setLocalTimetable(DEFAULT_TIMETABLE);
  };

  const updateEntry = (id: string, updates: Partial<TimetableEntry>) => {
    setLocalTimetable(localTimetable.map((e) => (e.id === id ? { ...e, ...updates } : e)));
  };

  const displayTimetable = editing ? localTimetable : timetable;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full overflow-y-auto p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-400/20 to-purple-400/20 border border-violet-400/20 flex items-center justify-center">
            <Calendar size={18} className="text-violet-400" />
          </div>
          Daily Timetable
        </h1>
        <div className="flex gap-2">
          {editing ? (
            <>
              <button onClick={handleReset} className="btn-secondary text-sm">
                Reset
              </button>
              <button onClick={() => setEditing(false)} className="btn-secondary text-sm">
                <X size={14} className="inline mr-1" />
                Cancel
              </button>
              <button onClick={handleSave} className="btn-primary text-sm flex items-center gap-1">
                <Check size={14} />
                Save
              </button>
            </>
          ) : (
            <button onClick={() => { setLocalTimetable(timetable); setEditing(true); }} className="btn-primary text-sm flex items-center gap-1">
              <Edit2 size={14} />
              Edit
            </button>
          )}
        </div>
      </div>

      {/* Timeline */}
      <div className="relative">
        <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-cyber-blue/30 via-cyber-purple/30 to-transparent" />

        <div className="space-y-2">
          {displayTimetable.map((entry, index) => {
            const Icon = iconMap[entry.icon] || BookOpen;
            const isCurrent = currentEntry?.id === entry.id;
            const isStudy = !['break', 'meal', 'routine'].includes(entry.category);
            const color = categoryColors[entry.category] || 'text-white/60';

            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.02 }}
                className={`relative flex items-start gap-4 p-4 rounded-2xl transition-all ${
                  isCurrent
                    ? 'bg-gradient-to-r from-cyber-blue/10 to-cyber-purple/10 border border-cyber-blue/20 shadow-neon'
                    : 'hover:bg-white/[0.02] border border-transparent'
                } ${editing ? 'cursor-pointer' : ''}`}
              >
                {/* Time indicator dot */}
                <div className="relative flex-shrink-0 mt-1">
                  <div
                    className={`w-3 h-3 rounded-full border-2 ${
                      isCurrent
                        ? 'bg-cyber-blue border-cyber-blue shadow-lg shadow-cyber-blue'
                        : isStudy
                        ? 'bg-cyber-card border-cyber-blue/30'
                        : 'bg-cyber-card border-white/10'
                    }`}
                  />
                </div>

                {/* Time */}
                <div className="w-24 flex-shrink-0 text-right">
                  <div className="text-xs font-mono text-white/50">
                    {entry.startTime}
                  </div>
                  <div className="text-[10px] font-mono text-white/20">
                    {entry.endTime}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  {editing ? (
                    <div className="space-y-2">
                      <input
                        type="text"
                        value={entry.subject}
                        onChange={(e) => updateEntry(entry.id, { subject: e.target.value })}
                        className="input-field text-sm font-semibold"
                      />
                      <div className="flex gap-2">
                        <input
                          type="time"
                          value={entry.startTime}
                          onChange={(e) => updateEntry(entry.id, { startTime: e.target.value })}
                          className="input-field w-28 text-xs font-mono"
                        />
                        <input
                          type="time"
                          value={entry.endTime}
                          onChange={(e) => updateEntry(entry.id, { endTime: e.target.value })}
                          className="input-field w-28 text-xs font-mono"
                        />
                        <select
                          value={entry.category}
                          onChange={(e) => updateEntry(entry.id, { category: e.target.value as any })}
                          className="input-field text-xs flex-1"
                        >
                          {['routine', 'revision', 'meal', 'practice', 'class', 'break', 'study', 'coding'].map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  ) : (
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center ${color}`}>
                        {Icon && <Icon size={16} />}
                      </div>
                      <div>
                        <div className={`text-sm font-medium ${isCurrent ? 'text-white' : 'text-white/70'}`}>
                          {entry.subject}
                        </div>
                        <div className="text-xs text-white/30 capitalize">{entry.category}</div>
                      </div>
                      {isCurrent && (
                        <div className="ml-auto">
                          <span className="text-[10px] text-cyber-blue font-mono bg-cyber-blue/10 px-2 py-0.5 rounded-full border border-cyber-blue/20">
                            Now
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
