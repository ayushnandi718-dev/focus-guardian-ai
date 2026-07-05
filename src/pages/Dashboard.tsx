import React from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  BookOpen,
  Brain,
  Zap,
  Target,
  Flame,
  TrendingUp,
  ChevronRight,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';
import FocusTimer from '../components/FocusTimer';

export default function Dashboard() {
  const {
    currentEntry,
    nextEntry,
    remainingTime,
    progress,
    currentTime,
    motivation,
    countdown,
    settings,
  } = useApp();

  const hours = currentTime.getHours().toString().padStart(2, '0');
  const minutes = currentTime.getMinutes().toString().padStart(2, '0');
  const dayName = currentTime.toLocaleDateString('en-US', { weekday: 'long' });
  const dateStr = currentTime.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="h-full overflow-y-auto p-6 space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Dashboard</h1>
          <p className="text-sm text-white/40">
            {dayName}, {dateStr}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right">
            <div className="text-xs text-white/40">Focus Score</div>
            <div className="text-lg font-bold text-cyber-blue">{settings?.focusScore || 100}%</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-white/40">Streak</div>
            <div className="text-lg font-bold text-cyber-gold flex items-center gap-1">
              <Flame size={16} className="text-orange-400" />
              {settings?.streak || 0} days
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Current Session */}
          <motion.div variants={itemVariants} className="card p-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-cyber-blue/5 to-transparent rounded-full -translate-y-1/2 translate-x-1/2" />

            <div className="relative z-10">
              <div className="flex items-center gap-2 text-sm text-white/40 mb-4">
                <Clock size={14} />
                <span>Current Session</span>
                <span className="text-white/20">•</span>
                <span className="text-cyber-blue font-mono">
                  {hours}:{minutes}
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    {currentEntry ? currentEntry.subject : 'Free Time'}
                  </h2>
                  <p className="text-sm text-white/50 mt-1">
                    {currentEntry
                      ? `${currentEntry.startTime} - ${currentEntry.endTime}`
                      : 'No scheduled activity'}
                  </p>
                </div>

                {currentEntry && (
                  <>
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="text-xs text-white/40 mb-1">Remaining</div>
                        <div className="text-3xl font-bold font-mono text-cyber-blue neon-text">
                          {remainingTime}
                        </div>
                      </div>
                      <div className="w-px h-12 bg-white/10" />
                      <div className="text-center">
                        <div className="text-xs text-white/40 mb-1">Next Up</div>
                        <div className="text-sm font-medium text-white/70">
                          {nextEntry ? nextEntry.subject : 'End of day'}
                        </div>
                        <div className="text-xs text-white/40">
                          {nextEntry ? nextEntry.startTime : ''}
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between text-xs text-white/40 mb-2">
                        <span>Progress</span>
                        <span>{Math.round(progress)}%</span>
                      </div>
                      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          className="h-full bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-pink rounded-full"
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </motion.div>

          {/* Motivation */}
          <motion.div variants={itemVariants} className="card p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyber-purple/20 to-cyber-pink/20 border border-cyber-purple/20 flex items-center justify-center flex-shrink-0">
                <Brain size={20} className="text-cyber-purple" />
              </div>
              <div>
                <p className="text-sm text-white/70 leading-relaxed italic">"{motivation}"</p>
                <p className="text-xs text-white/30 mt-2">Keep pushing forward, Ayush</p>
              </div>
            </div>
          </motion.div>

          {/* Quick Stats */}
          <motion.div variants={itemVariants} className="grid grid-cols-3 gap-4">
            {[
              {
                label: 'Distractions',
                value: settings?.distractionCount || 0,
                icon: Zap,
                color: 'text-red-400',
                bg: 'bg-red-500/10',
                border: 'border-red-500/20',
              },
              {
                label: 'Study Hours',
                value: (settings?.studyHours || 0).toFixed(1),
                icon: TrendingUp,
                color: 'text-green-400',
                bg: 'bg-green-500/10',
                border: 'border-green-500/20',
              },
              {
                label: 'Days Completed',
                value: settings?.totalDaysCompleted || 0,
                icon: Target,
                color: 'text-cyber-blue',
                bg: 'bg-cyber-blue/10',
                border: 'border-cyber-blue/20',
              },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className={`card p-4 ${stat.bg} ${stat.border}`}
                >
                  <Icon size={18} className={`${stat.color} mb-2`} />
                  <div className={`text-xl font-bold ${stat.color}`}>{stat.value}</div>
                  <div className="text-xs text-white/40">{stat.label}</div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Sidebar Right */}
        <div className="space-y-6">
          {/* Countdown */}
          <motion.div variants={itemVariants} className="card p-6 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-cyber-purple/5 to-transparent pointer-events-none" />
            <div className="relative z-10">
              <Target size={24} className="text-cyber-purple mx-auto mb-3" />
              <div className="text-5xl font-bold font-mono text-cyber-purple neon-text mb-2">
                {countdown.days}
              </div>
              <div className="text-sm text-white/50">{countdown.label}</div>
            </div>
          </motion.div>

          {/* Focus Timer */}
          <motion.div variants={itemVariants}>
            <FocusTimer />
          </motion.div>

          {/* Upcoming */}
          <motion.div variants={itemVariants} className="card p-6">
            <h3 className="text-sm font-semibold text-white/70 mb-4 flex items-center gap-2">
              <BookOpen size={14} className="text-cyber-blue" />
              Upcoming Tasks
            </h3>
            <div className="space-y-3">
              {[
                { time: '07:15', task: 'Question Practice' },
                { time: '08:15', task: 'Physics Live Class' },
                { time: '11:15', task: 'Chemistry Live Class' },
              ].map((task, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-cyber-blue/50" />
                    <span className="text-sm text-white/60">{task.task}</span>
                  </div>
                  <span className="text-xs font-mono text-white/40">{task.time}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
