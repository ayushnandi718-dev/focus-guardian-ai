import React from 'react';
import { motion } from 'framer-motion';
import { getCountdown, CountdownEvent } from '../utils/countdown';
import { Calendar, Trophy, Award } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = { Calendar, Trophy, Award };

interface CountdownCardProps {
  event: CountdownEvent;
}

export default function CountdownCard({ event }: CountdownCardProps) {
  const countdown = getCountdown(event.date);
  const Icon = iconMap[event.icon] || Calendar;

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      className="card p-6 relative overflow-hidden group"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 50%, ${event.color}, transparent)` }}
      />
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: `${event.color}20`, borderColor: `${event.color}30` }}
          >
            <Icon size={20} style={{ color: event.color }} />
          </div>
          <h3 className="text-white font-semibold">{event.name}</h3>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {[
            { label: 'Days', value: countdown.days },
            { label: 'Hours', value: countdown.hours },
            { label: 'Mins', value: countdown.minutes },
            { label: 'Secs', value: countdown.seconds },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <motion.div
                key={item.value}
                initial={{ scale: 1.2, opacity: 0.5 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-2xl font-bold font-mono mb-1"
                style={{ color: event.color }}
              >
                {String(item.value).padStart(2, '0')}
              </motion.div>
              <div className="text-[10px] text-white/40 uppercase tracking-wider">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
