import { useState, useEffect, useCallback } from 'react';
import { AppSettings, TimetableEntry, Todo, Mistake } from '../types';
import * as storeService from '../services/store';

export function useSettings() {
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    storeService.getSettings().then((s) => {
      setSettings(s);
      setLoading(false);
    });
  }, []);

  const update = useCallback(async (updates: Partial<AppSettings>) => {
    if (!settings) return;
    const newSettings = { ...settings, ...updates };
    await storeService.saveSettings(newSettings);
    setSettings(newSettings);
  }, [settings]);

  return { settings, loading, update };
}

export function useTimetable() {
  const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    storeService.getTimetable().then((t) => {
      setTimetable(t);
      setLoading(false);
    });
  }, []);

  const update = useCallback(async (newTimetable: TimetableEntry[]) => {
    await storeService.saveTimetable(newTimetable);
    setTimetable(newTimetable);
  }, []);

  return { timetable, loading, update };
}

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    storeService.getTodos().then((t) => {
      setTodos(t);
      setLoading(false);
    });
  }, []);

  const update = useCallback(async (newTodos: Todo[]) => {
    await storeService.saveTodos(newTodos);
    setTodos(newTodos);
  }, []);

  const addTodo = useCallback(async (todo: Todo) => {
    const newTodos = [...todos, todo];
    await storeService.saveTodos(newTodos);
    setTodos(newTodos);
  }, [todos]);

  const toggleTodo = useCallback(async (id: string) => {
    const newTodos = todos.map((t) =>
      t.id === id ? { ...t, completed: !t.completed } : t
    );
    await storeService.saveTodos(newTodos);
    setTodos(newTodos);
  }, [todos]);

  const removeTodo = useCallback(async (id: string) => {
    const newTodos = todos.filter((t) => t.id !== id);
    await storeService.saveTodos(newTodos);
    setTodos(newTodos);
  }, [todos]);

  return { todos, loading, update, addTodo, toggleTodo, removeTodo };
}

export function useMistakes() {
  const [mistakes, setMistakes] = useState<Mistake[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    storeService.getMistakes().then((m) => {
      setMistakes(m);
      setLoading(false);
    });
  }, []);

  const addMistake = useCallback(async (mistake: Mistake) => {
    const newMistakes = [...mistakes, mistake];
    await storeService.saveMistakes(newMistakes);
    setMistakes(newMistakes);
  }, [mistakes]);

  const updateMistake = useCallback(async (id: string, updates: Partial<Mistake>) => {
    const newMistakes = mistakes.map((m) =>
      m.id === id ? { ...m, ...updates } : m
    );
    await storeService.saveMistakes(newMistakes);
    setMistakes(newMistakes);
  }, [mistakes]);

  const removeMistake = useCallback(async (id: string) => {
    const newMistakes = mistakes.filter((m) => m.id !== id);
    await storeService.saveMistakes(newMistakes);
    setMistakes(newMistakes);
  }, [mistakes]);

  return { mistakes, loading, addMistake, updateMistake, removeMistake };
}
