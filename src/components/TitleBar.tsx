import React from 'react';
import { Minus, Square, X, Focus, Brain } from 'lucide-react';
import { motion } from 'framer-motion';

interface TitleBarProps {
  onMinimize: () => void;
  onMaximize: () => void;
  onClose: () => void;
}

export default function TitleBar({ onMinimize, onMaximize, onClose }: TitleBarProps) {
  return (
    <div className="h-10 flex items-center justify-between px-4 bg-cyber-black/80 backdrop-blur-xl border-b border-white/5 select-none">
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-cyber-blue to-cyber-purple flex items-center justify-center">
          <Brain size={14} className="text-white" />
        </div>
        <span className="text-sm font-semibold text-white/80 tracking-wide">Focus Guardian AI</span>
      </div>

      <div className="flex items-center gap-3">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-400 transition-colors"
          onClick={onMinimize}
        >
          <Minus size={8} className="text-cyber-black opacity-0 hover:opacity-100" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-400 transition-colors"
          onClick={onMaximize}
        >
          <Square size={7} className="text-cyber-black opacity-0 hover:opacity-100" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-400 transition-colors"
          onClick={onClose}
        >
          <X size={8} className="text-cyber-black opacity-0 hover:opacity-100" />
        </motion.button>
      </div>
    </div>
  );
}
