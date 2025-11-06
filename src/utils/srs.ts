import { SrsEntry } from '@/types';
import { v4 as uuid } from 'uuid';

const MIN_INTERVAL = 1; // day
const MAX_INTERVAL = 21;

export const createSrsEntry = (prompt: string): SrsEntry => ({
  id: uuid(),
  prompt,
  dueDate: new Date().toISOString(),
  strength: 2.5,
  repetitions: 0
});

export const updateSrsEntry = (entry: SrsEntry, quality: 0 | 1 | 2 | 3 | 4 | 5): SrsEntry => {
  let { strength, repetitions } = entry;
  let interval = MIN_INTERVAL;

  if (quality < 3) {
    repetitions = 0;
    interval = MIN_INTERVAL;
  } else {
    if (repetitions === 0) interval = MIN_INTERVAL;
    else if (repetitions === 1) interval = 6;
    else interval = Math.round(intervalFromStrength(strength, repetitions));
    repetitions += 1;
    strength = Math.max(1.3, strength + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
  }

  interval = Math.min(MAX_INTERVAL, Math.max(MIN_INTERVAL, interval));
  const nextDue = new Date();
  nextDue.setDate(nextDue.getDate() + interval);

  return {
    ...entry,
    strength: parseFloat(strength.toFixed(2)),
    repetitions,
    dueDate: nextDue.toISOString(),
    lastReviewed: new Date().toISOString()
  };
};

const intervalFromStrength = (strength: number, repetitions: number) => {
  return Math.round(repetitions * strength * 2.5);
};

export const adjustForMissedSession = (entry: SrsEntry): SrsEntry => {
  const now = new Date();
  const due = new Date(entry.dueDate);
  if (now <= due) return entry;
  const diffDays = Math.ceil((now.getTime() - due.getTime()) / (1000 * 60 * 60 * 24));
  const weakened = Math.max(1.3, entry.strength - diffDays * 0.1);
  return {
    ...entry,
    strength: parseFloat(weakened.toFixed(2)),
    dueDate: now.toISOString()
  };
};
