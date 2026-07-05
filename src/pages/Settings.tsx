import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings as SettingsIcon,
  Bell,
  Volume2,
  Monitor,
  Globe,
  Shield,
  Palette,
  Rocket,
  Eye,
  EyeOff,
  Save,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../contexts/AppContext';

export default function Settings() {
  const { settings, updateSettings } = useApp();
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    if (settings) {
      await updateSettings(settings);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  const handleReset = async () => {
    if (settings) {
      await updateSettings({
        focusScore: 100,
        distractionCount: 0,
        streak: 0,
      });
    }
  };

  const addBlockedApp = () => {
    if (!settings) return;
    const app = prompt('Enter app name (e.g., chrome.exe):');
    if (app && !settings.blockedApps.includes(app)) {
      updateSettings({ blockedApps: [...settings.blockedApps, app] });
    }
  };

  const removeBlockedApp = (app: string) => {
    if (!settings) return;
    updateSettings({ blockedApps: settings.blockedApps.filter((a) => a !== app) });
  };

  const addBlockedWebsite = () => {
    if (!settings) return;
    const site = prompt('Enter website (e.g., instagram.com):');
    if (site && !settings.blockedWebsites.includes(site)) {
      updateSettings({ blockedWebsites: [...settings.blockedWebsites, site] });
    }
  };

  const removeBlockedWebsite = (site: string) => {
    if (!settings) return;
    updateSettings({ blockedWebsites: settings.blockedWebsites.filter((s) => s !== site) });
  };

  if (!settings) return null;

  const sections = [
    {
      title: 'Notifications',
      icon: Bell,
      color: 'text-yellow-400',
      content: (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-white/80">Enable Notifications</div>
              <div className="text-xs text-white/40">Get notified before schedule changes</div>
            </div>
            <button
              onClick={() => updateSettings({ notificationsEnabled: !settings.notificationsEnabled })}
              className={`w-12 h-6 rounded-full transition-colors ${
                settings.notificationsEnabled ? 'bg-cyber-blue' : 'bg-white/10'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.notificationsEnabled ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>
      ),
    },
    {
      title: 'Voice & Sound',
      icon: Volume2,
      color: 'text-purple-400',
      content: (
        <div className="space-y-4">
          <div>
            <div className="text-sm text-white/80 mb-2">Voice</div>
            <select
              value={settings.voice}
              onChange={(e) => updateSettings({ voice: e.target.value })}
              className="input-field"
            >
              <option value="Microsoft Zira Desktop">Microsoft Zira (Female)</option>
              <option value="Microsoft David Desktop">Microsoft David (Male)</option>
            </select>
          </div>
          <div>
            <div className="text-sm text-white/80 mb-2">Voice Speed: {settings.voiceSpeed}x</div>
            <input
              type="range"
              min="0.5"
              max="2"
              step="0.1"
              value={settings.voiceSpeed}
              onChange={(e) => updateSettings({ voiceSpeed: parseFloat(e.target.value) })}
              className="w-full"
            />
          </div>
        </div>
      ),
    },
    {
      title: 'Blocked Applications',
      icon: Monitor,
      color: 'text-cyan-400',
      content: (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {settings.blockedApps.map((app) => (
              <span key={app} className="badge bg-red-500/10 border border-red-500/20 text-red-400">
                {app}
                <button onClick={() => removeBlockedApp(app)} className="ml-2 hover:text-red-300">&times;</button>
              </span>
            ))}
          </div>
          <button onClick={addBlockedApp} className="btn-secondary text-xs">
            + Add Application
          </button>
        </div>
      ),
    },
    {
      title: 'Blocked Websites',
      icon: Globe,
      color: 'text-emerald-400',
      content: (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {settings.blockedWebsites.map((site) => (
              <span key={site} className="badge bg-red-500/10 border border-red-500/20 text-red-400">
                {site}
                <button onClick={() => removeBlockedWebsite(site)} className="ml-2 hover:text-red-300">&times;</button>
              </span>
            ))}
          </div>
          <button onClick={addBlockedWebsite} className="btn-secondary text-xs">
            + Add Website
          </button>
        </div>
      ),
    },
    {
      title: 'Focus & Security',
      icon: Shield,
      color: 'text-red-400',
      content: (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-white/80">Focus Mode</div>
              <div className="text-xs text-white/40">Monitor applications and detect distractions</div>
            </div>
            <button
              onClick={() => updateSettings({ focusMode: !settings.focusMode })}
              className={`w-12 h-6 rounded-full transition-colors ${
                settings.focusMode ? 'bg-cyber-blue' : 'bg-white/10'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.focusMode ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-white/80">Auto Launch with Windows</div>
              <div className="text-xs text-white/40">Start Focus Guardian on boot</div>
            </div>
            <button
              onClick={() => {
                updateSettings({ autoLaunch: !settings.autoLaunch });
                window.electronAPI?.setAutoLaunch(!settings.autoLaunch);
              }}
              className={`w-12 h-6 rounded-full transition-colors ${
                settings.autoLaunch ? 'bg-cyber-blue' : 'bg-white/10'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  settings.autoLaunch ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>
      ),
    },
    {
      title: 'Reset Stats',
      icon: RotateCcw,
      color: 'text-orange-400',
      content: (
        <div>
          <p className="text-sm text-white/50 mb-3">
            Reset your focus score, distraction count, and streak data.
          </p>
          <button onClick={handleReset} className="btn-secondary text-sm flex items-center gap-2">
            <RotateCcw size={14} />
            Reset Statistics
          </button>
        </div>
      ),
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full overflow-y-auto p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-gray-400/20 to-slate-400/20 border border-gray-400/20 flex items-center justify-center">
            <SettingsIcon size={18} className="text-gray-400" />
          </div>
          Settings
        </h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSave}
          className={`btn-primary flex items-center gap-2 ${saved ? 'bg-emerald-500' : ''}`}
        >
          {saved ? (
            <>
              <Save size={16} />
              Saved!
            </>
          ) : (
            <>
              <Save size={16} />
              Save Settings
            </>
          )}
        </motion.button>
      </div>

      <div className="space-y-4">
        {sections.map((section, i) => {
          const Icon = section.icon;
          return (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="card p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <Icon size={18} className={section.color} />
                <h2 className="text-sm font-semibold text-white/80">{section.title}</h2>
              </div>
              {section.content}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
