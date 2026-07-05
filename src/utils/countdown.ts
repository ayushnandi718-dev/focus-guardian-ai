export interface CountdownEvent {
  name: string;
  date: string;
  color: string;
  icon: string;
}

export const JEE_EVENTS: CountdownEvent[] = [
  { name: 'JEE Main 2026', date: '2026-07-20', color: '#00d4ff', icon: 'Calendar' },
  { name: 'JEE Advanced 2026', date: '2026-08-15', color: '#7c3aed', icon: 'Trophy' },
  { name: 'WBJEE 2026', date: '2026-06-30', color: '#ec4899', icon: 'Award' },
];

export function getCountdown(targetDate: string): { days: number; hours: number; minutes: number; seconds: number } {
  const now = new Date();
  const target = new Date(targetDate);
  const diff = target.getTime() - now.getTime();

  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds };
}

export function getJeeCountdown(): { days: number; label: string } {
  const target = new Date('2026-08-15');
  const now = new Date();
  const diff = target.getTime() - now.getTime();
  const days = Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
  return { days, label: 'Days Until JEE Advanced' };
}
