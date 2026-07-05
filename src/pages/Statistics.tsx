import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  TrendingUp,
  Clock,
  Zap,
  Target,
  Brain,
  Activity,
  Calendar,
  Flame,
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';
import { useApp } from '../contexts/AppContext';

const weeklyData = [
  { day: 'Mon', hours: 7.5, focus: 85, distractions: 3 },
  { day: 'Tue', hours: 8.2, focus: 90, distractions: 2 },
  { day: 'Wed', hours: 6.8, focus: 75, distractions: 5 },
  { day: 'Thu', hours: 9.1, focus: 95, distractions: 1 },
  { day: 'Fri', hours: 7.9, focus: 88, distractions: 3 },
  { day: 'Sat', hours: 5.5, focus: 70, distractions: 6 },
  { day: 'Sun', hours: 6.0, focus: 72, distractions: 4 },
];

const subjectData = [
  { subject: 'Physics', hours: 18.5, color: '#00d4ff' },
  { subject: 'Chemistry', hours: 15.2, color: '#7c3aed' },
  { subject: 'Mathematics', hours: 20.1, color: '#ec4899' },
  { subject: 'Coding', hours: 5.5, color: '#39ff14' },
  { subject: 'Revision', hours: 8.0, color: '#ffd700' },
];

const monthlyData = Array.from({ length: 30 }, (_, i) => ({
  date: `Day ${i + 1}`,
  hours: Math.random() * 10 + 2,
}));

export default function Statistics() {
  const { settings } = useApp();
  const [timeRange, setTimeRange] = useState<'weekly' | 'monthly'>('weekly');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const totalHours = weeklyData.reduce((sum, d) => sum + d.hours, 0);
  const avgFocus = Math.round(weeklyData.reduce((sum, d) => sum + d.focus, 0) / weeklyData.length);
  const totalDistractions = weeklyData.reduce((sum, d) => sum + d.distractions, 0);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="h-full overflow-y-auto p-6 space-y-6"
    >
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-green-400/20 to-cyan-400/20 border border-green-400/20 flex items-center justify-center">
            <BarChart3 size={18} className="text-green-400" />
          </div>
          Statistics
        </h1>
        <div className="flex gap-2">
          {(['weekly', 'monthly'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
                timeRange === range
                  ? 'bg-cyber-blue/20 text-cyber-blue border border-cyber-blue/30'
                  : 'bg-white/5 text-white/40 border border-white/10 hover:bg-white/10'
              }`}
            >
              {range.charAt(0).toUpperCase() + range.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Summary Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Hours', value: totalHours.toFixed(1), icon: Clock, color: 'text-cyber-blue' },
          { label: 'Avg Focus', value: `${avgFocus}%`, icon: Brain, color: 'text-cyber-purple' },
          { label: 'Distractions', value: totalDistractions, icon: Zap, color: 'text-red-400' },
          { label: 'Streak', value: `${settings?.streak || 0}d`, icon: Flame, color: 'text-orange-400' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="card p-4">
              <Icon size={18} className={`${stat.color} mb-2`} />
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-white/40">{stat.label}</div>
            </div>
          );
        })}
      </motion.div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Study Hours Trend */}
        <motion.div variants={itemVariants} className="card p-6">
          <h3 className="text-sm font-semibold text-white/70 mb-4 flex items-center gap-2">
            <TrendingUp size={14} className="text-cyber-blue" />
            Study Hours Trend
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeRange === 'weekly' ? weeklyData : monthlyData}>
                <defs>
                  <linearGradient id="studyGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00d4ff" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="#00d4ff" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis
                  dataKey={timeRange === 'weekly' ? 'day' : 'date'}
                  stroke="rgba(255,255,255,0.2)"
                  tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.4)' }}
                />
                <YAxis
                  stroke="rgba(255,255,255,0.2)"
                  tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.4)' }}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(30,30,50,0.9)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#fff',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="hours"
                  stroke="#00d4ff"
                  fill="url(#studyGradient)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Subject Distribution */}
        <motion.div variants={itemVariants} className="card p-6">
          <h3 className="text-sm font-semibold text-white/70 mb-4 flex items-center gap-2">
            <Activity size={14} className="text-cyber-purple" />
            Subject Distribution
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={subjectData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis
                  type="number"
                  stroke="rgba(255,255,255,0.2)"
                  tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.4)' }}
                />
                <YAxis
                  dataKey="subject"
                  type="category"
                  stroke="rgba(255,255,255,0.2)"
                  tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.4)' }}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(30,30,50,0.9)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#fff',
                  }}
                />
                <Bar dataKey="hours" radius={[0, 6, 6, 0]}>
                  {subjectData.map((entry, index) => (
                    <rect key={index} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Focus Score */}
        <motion.div variants={itemVariants} className="card p-6">
          <h3 className="text-sm font-semibold text-white/70 mb-4 flex items-center gap-2">
            <Target size={14} className="text-cyber-pink" />
            Focus Score Trend
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis
                  dataKey="day"
                  stroke="rgba(255,255,255,0.2)"
                  tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.4)' }}
                />
                <YAxis
                  domain={[0, 100]}
                  stroke="rgba(255,255,255,0.2)"
                  tick={{ fontSize: 11, fill: 'rgba(255,255,255,0.4)' }}
                />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(30,30,50,0.9)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    color: '#fff',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="focus"
                  stroke="#ec4899"
                  strokeWidth={2}
                  dot={{ fill: '#ec4899', r: 4 }}
                />
                <Line
                  type="monotone"
                  dataKey="distractions"
                  stroke="#ff0044"
                  strokeWidth={2}
                  dot={{ fill: '#ff0044', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Heatmap Placeholder */}
        <motion.div variants={itemVariants} className="card p-6">
          <h3 className="text-sm font-semibold text-white/70 mb-4 flex items-center gap-2">
            <Calendar size={14} className="text-cyber-gold" />
            Study Activity (Last 30 Days)
          </h3>
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: 30 }, (_, i) => {
              const intensity = Math.random();
              const level = intensity > 0.7 ? 'high' : intensity > 0.4 ? 'medium' : intensity > 0.2 ? 'low' : 'none';
              const colors = {
                high: 'bg-cyber-blue/60',
                medium: 'bg-cyber-purple/40',
                low: 'bg-white/10',
                none: 'bg-white/5',
              };
              return (
                <div
                  key={i}
                  className={`aspect-square rounded-md ${colors[level]} hover:scale-110 transition-transform cursor-pointer`}
                  title={`Day ${i + 1}: ${Math.round(intensity * 10)} hours`}
                />
              );
            })}
          </div>
          <div className="flex items-center gap-3 mt-4 text-[10px] text-white/30">
            <span>Less</span>
            <div className="w-3 h-3 rounded bg-white/5" />
            <div className="w-3 h-3 rounded bg-white/10" />
            <div className="w-3 h-3 rounded bg-cyber-purple/40" />
            <div className="w-3 h-3 rounded bg-cyber-blue/60" />
            <span>More</span>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
