import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppProvider, useApp } from './contexts/AppContext';
import TitleBar from './components/TitleBar';
import Sidebar from './components/Sidebar';
import DistractionModal from './components/DistractionModal';
import Dashboard from './pages/Dashboard';
import FocusTimerPage from './pages/FocusTimerPage';
import Statistics from './pages/Statistics';
import Todos from './pages/Todos';
import Mistakes from './pages/Mistakes';
import CountdownPage from './pages/CountdownPage';
import TimetablePage from './pages/TimetablePage';
import Settings from './pages/Settings';
import { PageView } from './types';

function AppContent() {
  const [currentPage, setCurrentPage] = useState<PageView>('dashboard');

  const handleMinimize = () => window.electronAPI?.minimizeWindow();
  const handleMaximize = () => window.electronAPI?.maximizeWindow();
  const handleClose = () => window.electronAPI?.closeWindow();

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'focus-timer': return <FocusTimerPage />;
      case 'statistics': return <Statistics />;
      case 'todos': return <Todos />;
      case 'mistakes': return <Mistakes />;
      case 'countdown': return <CountdownPage />;
      case 'timetable': return <TimetablePage />;
      case 'settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-cyber-black">
      <TitleBar
        onMinimize={handleMinimize}
        onMaximize={handleMaximize}
        onClose={handleClose}
      />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />

        <main className="flex-1 overflow-hidden bg-gradient-to-br from-cyber-black via-[#0d0d1a] to-[#0a0a15]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <DistractionModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
