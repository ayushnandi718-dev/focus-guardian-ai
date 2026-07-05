import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckSquare,
  Plus,
  Trash2,
  Flag,
  Circle,
  CheckCircle2,
  AlertCircle,
  ListTodo,
} from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { useTodos } from '../hooks/useStore';
import { Todo } from '../types';

export default function Todos() {
  const { todos, addTodo, toggleTodo, removeTodo } = useTodos();
  const [newTodo, setNewTodo] = useState('');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const handleAdd = () => {
    if (!newTodo.trim()) return;
    const todo: Todo = {
      id: uuidv4(),
      text: newTodo.trim(),
      completed: false,
      priority,
      recurring: false,
      createdAt: new Date().toISOString(),
      order: todos.length,
    };
    addTodo(todo);
    setNewTodo('');
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const priorityColors = {
    low: 'text-green-400',
    medium: 'text-yellow-400',
    high: 'text-red-400',
  };

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full overflow-y-auto p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-400/20 to-cyan-400/20 border border-emerald-400/20 flex items-center justify-center">
            <CheckSquare size={18} className="text-emerald-400" />
          </div>
          To-Do List
        </h1>
        <div className="text-sm text-white/40">
          {completedCount}/{todos.length} completed
        </div>
      </div>

      {/* Add Todo */}
      <div className="card p-4 mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="Add a new task..."
            className="input-field flex-1"
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as 'low' | 'medium' | 'high')}
            className="input-field w-32"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAdd}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={16} />
            Add
          </motion.button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-4">
        {(['all', 'active', 'completed'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all ${
              filter === f
                ? 'bg-cyber-blue/20 text-cyber-blue border border-cyber-blue/30'
                : 'bg-white/5 text-white/40 border border-white/10 hover:bg-white/10'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Todo List */}
      <div className="space-y-2">
        {filteredTodos.length === 0 && (
          <div className="card p-12 text-center">
            <ListTodo size={40} className="text-white/20 mx-auto mb-4" />
            <p className="text-white/40 text-sm">No tasks yet. Add your first task above!</p>
          </div>
        )}
        {filteredTodos.map((todo, index) => (
          <motion.div
            key={todo.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.03 }}
            className={`card p-4 flex items-center gap-3 group ${
              todo.completed ? 'opacity-50' : ''
            }`}
          >
            <button
              onClick={() => toggleTodo(todo.id)}
              className="flex-shrink-0"
            >
              {todo.completed ? (
                <CheckCircle2 size={20} className="text-emerald-400" />
              ) : (
                <Circle size={20} className="text-white/30 group-hover:text-white/50 transition-colors" />
              )}
            </button>
            <span
              className={`flex-1 text-sm ${
                todo.completed ? 'line-through text-white/30' : 'text-white/80'
              }`}
            >
              {todo.text}
            </span>
            <Flag size={14} className={priorityColors[todo.priority]} />
            <button
              onClick={() => removeTodo(todo.id)}
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <Trash2 size={14} className="text-red-400/60 hover:text-red-400" />
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
