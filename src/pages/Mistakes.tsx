import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookMarked,
  Plus,
  Search,
  Filter,
  Trash2,
  BookOpen,
  Atom,
  Sigma,
  Code,
  Beaker,
} from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { useMistakes } from '../hooks/useStore';
import { Mistake } from '../types';

const subjectIcons: Record<string, React.ElementType> = {
  Physics: Atom,
  Chemistry: Beaker,
  Mathematics: Sigma,
  Coding: Code,
};

export default function Mistakes() {
  const { mistakes, addMistake, removeMistake } = useMistakes();
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [form, setForm] = useState({
    subject: 'Physics',
    topic: '',
    mistake: '',
    solution: '',
    revisionDate: '',
  });

  const handleAdd = () => {
    if (!form.topic || !form.mistake || !form.solution) return;
    const mistake: Mistake = {
      id: uuidv4(),
      subject: form.subject,
      topic: form.topic,
      mistake: form.mistake,
      solution: form.solution,
      revisionDate: form.revisionDate || new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
    };
    addMistake(mistake);
    setForm({ subject: 'Physics', topic: '', mistake: '', solution: '', revisionDate: '' });
    setShowForm(false);
  };

  const filtered = mistakes.filter((m) => {
    const matchesSearch =
      m.topic.toLowerCase().includes(search.toLowerCase()) ||
      m.mistake.toLowerCase().includes(search.toLowerCase());
    const matchesSubject = subjectFilter === 'all' || m.subject === subjectFilter;
    return matchesSearch && matchesSubject;
  });

  const subjects = ['Physics', 'Chemistry', 'Mathematics', 'Coding'];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full overflow-y-auto p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-400/20 to-red-400/20 border border-orange-400/20 flex items-center justify-center">
            <BookMarked size={18} className="text-orange-400" />
          </div>
          Mistake Notebook
        </h1>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowForm(!showForm)}
          className="btn-primary flex items-center gap-2"
        >
          <Plus size={16} />
          Add Mistake
        </motion.button>
      </div>

      {/* Add Form */}
      {showForm && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="card p-6 mb-6 space-y-4"
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-white/40 mb-1 block">Subject</label>
              <select
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="input-field"
              >
                {subjects.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs text-white/40 mb-1 block">Revision Date</label>
              <input
                type="date"
                value={form.revisionDate}
                onChange={(e) => setForm({ ...form, revisionDate: e.target.value })}
                className="input-field"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-white/40 mb-1 block">Topic</label>
            <input
              type="text"
              value={form.topic}
              onChange={(e) => setForm({ ...form, topic: e.target.value })}
              placeholder="e.g., Newton's Laws, Organic Chemistry"
              className="input-field"
            />
          </div>
          <div>
            <label className="text-xs text-white/40 mb-1 block">What went wrong?</label>
            <textarea
              value={form.mistake}
              onChange={(e) => setForm({ ...form, mistake: e.target.value })}
              placeholder="Describe your mistake..."
              className="input-field resize-none h-20"
            />
          </div>
          <div>
            <label className="text-xs text-white/40 mb-1 block">Solution</label>
            <textarea
              value={form.solution}
              onChange={(e) => setForm({ ...form, solution: e.target.value })}
              placeholder="How should it be done correctly?"
              className="input-field resize-none h-20"
            />
          </div>
          <div className="flex gap-3 justify-end">
            <button onClick={() => setShowForm(false)} className="btn-secondary text-sm">
              Cancel
            </button>
            <button onClick={handleAdd} className="btn-primary text-sm">
              Save Mistake
            </button>
          </div>
        </motion.div>
      )}

      {/* Search & Filter */}
      <div className="flex gap-3 mb-6">
        <div className="flex-1 relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search mistakes..."
            className="input-field pl-9"
          />
        </div>
        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="input-field w-40"
        >
          <option value="all">All Subjects</option>
          {subjects.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* Mistakes List */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="card p-12 text-center">
            <BookOpen size={40} className="text-white/20 mx-auto mb-4" />
            <p className="text-white/40 text-sm">
              {search || subjectFilter !== 'all'
                ? 'No mistakes match your search.'
                : 'No mistakes recorded yet. Learning from mistakes is the key to success!'}
            </p>
          </div>
        )}
        {filtered.map((mistake, index) => {
          const Icon = subjectIcons[mistake.subject] || BookOpen;
          return (
            <motion.div
              key={mistake.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
              className="card p-5 group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                    <Icon size={16} className="text-cyber-blue" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">{mistake.topic}</h3>
                    <span className="text-xs text-white/30">{mistake.subject}</span>
                  </div>
                </div>
                <button
                  onClick={() => removeMistake(mistake.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 size={14} className="text-red-400/60 hover:text-red-400" />
                </button>
              </div>
              <div className="space-y-2">
                <div className="p-3 rounded-lg bg-red-500/5 border border-red-500/10">
                  <div className="text-xs text-red-400 font-medium mb-1">Mistake</div>
                  <p className="text-sm text-white/60">{mistake.mistake}</p>
                </div>
                <div className="p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
                  <div className="text-xs text-emerald-400 font-medium mb-1">Solution</div>
                  <p className="text-sm text-white/60">{mistake.solution}</p>
                </div>
              </div>
              {mistake.revisionDate && (
                <div className="mt-3 text-xs text-white/30">
                  Review by:{' '}
                  {new Date(mistake.revisionDate).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                  })}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
