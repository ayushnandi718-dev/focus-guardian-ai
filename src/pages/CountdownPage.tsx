import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Plus, Calendar, Trash2 } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import CountdownCard from '../components/CountdownCard';
import { JEE_EVENTS, CountdownEvent, getCountdown } from '../utils/countdown';

export default function CountdownPage() {
  const [customEvents, setCustomEvents] = useState<CountdownEvent[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [newEvent, setNewEvent] = useState({ name: '', date: '', color: '#00d4ff', icon: 'Calendar' });

  const handleAdd = () => {
    if (!newEvent.name || !newEvent.date) return;
    setCustomEvents([...customEvents, { ...newEvent, icon: 'Calendar' }]);
    setNewEvent({ name: '', date: '', color: '#00d4ff', icon: 'Calendar' });
    setShowAdd(false);
  };

  const handleRemove = (index: number) => {
    setCustomEvents(customEvents.filter((_, i) => i !== index));
  };

  const allEvents = [...JEE_EVENTS, ...customEvents];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full overflow-y-auto p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400/20 to-blue-400/20 border border-cyan-400/20 flex items-center justify-center">
            <Clock size={18} className="text-cyan-400" />
          </div>
          Countdowns
        </h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAdd(!showAdd)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={16} />
          Add Event
        </motion.button>
      </div>

      {showAdd && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="card p-6 mb-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="text"
              value={newEvent.name}
              onChange={(e) => setNewEvent({ ...newEvent, name: e.target.value })}
              placeholder="Event name"
              className="input-field"
            />
            <input
              type="date"
              value={newEvent.date}
              onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
              className="input-field"
            />
            <input
              type="color"
              value={newEvent.color}
              onChange={(e) => setNewEvent({ ...newEvent, color: e.target.value })}
              className="input-field h-10"
            />
          </div>
          <div className="flex gap-3 justify-end mt-4">
            <button onClick={() => setShowAdd(false)} className="btn-secondary text-sm">
              Cancel
            </button>
            <button onClick={handleAdd} className="btn-primary text-sm">
              Add Event
            </button>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {allEvents.map((event, index) => (
          <div key={index} className="relative group">
            <CountdownCard event={event} />
            {index >= JEE_EVENTS.length && (
              <button
                onClick={() => handleRemove(index - JEE_EVENTS.length)}
                className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-lg bg-red-500/20 border border-red-500/30 flex items-center justify-center hover:bg-red-500/30"
              >
                <Trash2 size={14} className="text-red-400" />
              </button>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
