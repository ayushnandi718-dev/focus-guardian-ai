import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Timer,
  BarChart3,
  CheckSquare,
  BookMarked,
  Clock,
  Settings,
  Calendar,
  Brain,
} from 'lucide-react';
import { PageView } from '../types';

interface SidebarProps {
  currentPage: PageView;
  onNavigate: (page: PageView) => void;
}

const navItems: { id: PageView; label: string; icon: React.ElementType }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'focus-timer', label: 'Focus Timer', icon: Timer },
  { id: 'statistics', label: 'Statistics', icon: BarChart3 },
  { id: 'todos', label: 'To-Do List', icon: CheckSquare },
  { id: 'mistakes', label: 'Mistake Notebook', icon: BookMarked },
  { id: 'countdown', label: 'Countdown', icon: Clock },
  { id: 'timetable', label: 'Timetable', icon: Calendar },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  return (
    <div className="w-16 lg:w-56 h-full bg-cyber-black/50 backdrop-blur-xl border-r border-white/5 flex flex-col py-4 gap-1 px-2">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="hidden lg:flex items-center gap-3 px-4 py-3 mb-4"
      >
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-cyber-blue via-cyber-purple to-cyber-pink flex items-center justify-center shadow-lg shadow-cyber-blue/20">
          <Brain size={22} className="text-white" />
        </div>
        <div>
          <h1 className="text-sm font-bold gradient-text">Focus Guardian</h1>
          <p className="text-[10px] text-white/40">Ayush's Study Assistant</p>
        </div>
      </motion.div>

      <div className="flex flex-col gap-1">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          return (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-3 px-3 lg:px-4 py-2.5 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-cyber-blue/10 to-cyber-purple/10 border border-cyber-blue/20 shadow-neon'
                  : 'hover:bg-white/5 border border-transparent'
              }`}
            >
              <Icon
                size={20}
                className={`transition-colors ${
                  isActive ? 'text-cyber-blue' : 'text-white/40 group-hover:text-white/60'
                }`}
              />
              <span
                className={`hidden lg:block text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-white/50'
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="activeIndicator"
                  className="hidden lg:block ml-auto w-1.5 h-1.5 rounded-full bg-cyber-blue shadow-lg shadow-cyber-blue"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
