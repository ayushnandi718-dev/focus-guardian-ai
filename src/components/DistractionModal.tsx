import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, ArrowLeft, Coffee, Zap, Clock, Brain } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export default function DistractionModal() {
  const { showDistractionModal, distractionMessage, dismissDistraction, snoozeDistraction, currentEntry, countdown } =
    useApp();

  useEffect(() => {
    if (showDistractionModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [showDistractionModal]);

  const handleContinueAnyway = () => {
    snoozeDistraction();
  };

  const handleReturnToStudy = () => {
    dismissDistraction();
  };

  const handleTakeBreak = () => {
    dismissDistraction();
  };

  return (
    <AnimatePresence>
      {showDistractionModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-xl"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative max-w-lg w-full mx-4"
          >
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-cyber-card/90 to-cyber-dark/90 border border-red-500/20 shadow-2xl shadow-red-500/10">
              <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 via-transparent to-transparent pointer-events-none" />

              {/* Scanning line effect */}
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <motion.div
                  animate={{ y: ['-100%', '100%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="w-full h-[2px] bg-gradient-to-r from-transparent via-red-500/30 to-transparent"
                />
              </div>

              <div className="relative p-8 text-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1], rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2 }}
                  className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-red-500/20 to-red-600/20 border-2 border-red-500/30 flex items-center justify-center"
                >
                  <AlertTriangle size={40} className="text-red-400" />
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-3xl font-black text-white mb-2"
                >
                  STOP.
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-lg text-white/70 mb-2"
                >
                  You planned to study{' '}
                  <span className="text-cyber-blue font-semibold">{currentEntry?.subject || 'Focus'}</span>
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-sm text-white/50 mb-6 leading-relaxed max-w-sm mx-auto"
                >
                  {distractionMessage}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex items-center justify-center gap-2 mb-8"
                >
                  <Brain size={16} className="text-cyber-purple" />
                  <span className="text-cyber-purple font-mono font-bold text-lg">
                    {countdown.days} Days Until JEE Advanced
                  </span>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-col gap-3"
                >
                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(0, 212, 255, 0.3)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleReturnToStudy}
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyber-blue to-cyber-purple text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyber-blue/20"
                  >
                    <ArrowLeft size={16} />
                    Return to Study
                  </motion.button>

                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleTakeBreak}
                      className="flex-1 py-3 rounded-2xl bg-white/5 border border-white/10 text-white/70 font-medium text-xs flex items-center justify-center gap-1.5 hover:bg-white/10 transition-colors"
                    >
                      <Coffee size={14} />
                      Take Break
                    </motion.button>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleContinueAnyway}
                      className="flex-1 py-3 rounded-2xl bg-white/5 border border-red-500/20 text-red-400 font-medium text-xs flex items-center justify-center gap-1.5 hover:bg-red-500/10 transition-colors"
                    >
                      <Zap size={14} />
                      Continue Anyway
                    </motion.button>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
