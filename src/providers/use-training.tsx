'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { v4 as uuid } from 'uuid';

export interface Exercise {
  id: string;
  type: 'word' | 'pattern' | 'sequence' | 'number';
  prompt: string;
  difficulty: number;
  answer: string;
  options?: string[];
}

export interface WorkoutSession {
  id: string;
  date: string;
  exercises: Exercise[];
  accuracy: number;
  reactionTime: number;
  feedback: string;
  responses: Record<string, { correct: boolean; reactionMs: number }>;
}

interface TrainingContextValue {
  sessions: WorkoutSession[];
  currentSession?: WorkoutSession;
  startSession: () => WorkoutSession;
  completeExercise: (exerciseId: string, isCorrect: boolean, reactionMs: number) => void;
  endSession: () => void;
  getAdaptiveExercises: (baseline?: number) => Exercise[];
}

const TrainingContext = createContext<TrainingContextValue | undefined>(undefined);

const basePrompts: Exercise[] = [
  {
    id: 'word-alpha',
    type: 'word',
    prompt: 'Remember these words: Ocean, Lantern, Sapphire, Meadow',
    difficulty: 1,
    answer: 'ocean lantern sapphire meadow'
  },
  {
    id: 'pattern-tiles',
    type: 'pattern',
    prompt: 'Memorize the highlighted tiles sequence on the grid',
    difficulty: 1,
    answer: '1-4-6-2'
  },
  {
    id: 'sequence-numbers',
    type: 'sequence',
    prompt: 'Remember the sequence: 7, 1, 4, 9, 2',
    difficulty: 1,
    answer: '7,1,4,9,2'
  },
  {
    id: 'number-focus',
    type: 'number',
    prompt: 'Repeat the number after 5 seconds: 48217',
    difficulty: 1,
    answer: '48217'
  }
];

export function TrainingProvider({ children }: { children: React.ReactNode }) {
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);
  const [currentSession, setCurrentSession] = useState<WorkoutSession | undefined>();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const stored = localStorage.getItem('memorycoach-sessions');
    if (stored) {
      setSessions(JSON.parse(stored));
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    localStorage.setItem('memorycoach-sessions', JSON.stringify(sessions));
  }, [sessions]);

  const getAdaptiveExercises = (baseline = 50) => {
    const difficulty = Math.max(1, Math.min(5, Math.round(baseline / 20)));
    return basePrompts.map((exercise) => ({
      ...exercise,
      id: `${exercise.id}-${uuid()}`,
      difficulty,
      prompt: `${exercise.prompt} (Level ${difficulty})`
    }));
  };

  const startSession = () => {
    const session: WorkoutSession = {
      id: uuid(),
      date: new Date().toISOString(),
      exercises: getAdaptiveExercises(),
      accuracy: 0,
      reactionTime: 0,
      feedback: '',
      responses: {}
    };
    setCurrentSession(session);
    return session;
  };

  const completeExercise = (exerciseId: string, isCorrect: boolean, reactionMs: number) => {
    setCurrentSession((prev) => {
      if (!prev) return prev;
      const updatedResponses = {
        ...prev.responses,
        [exerciseId]: { correct: isCorrect, reactionMs }
      };
      const total = prev.exercises.length;
      const correctCount = Object.values(updatedResponses).filter((response) => response.correct).length;
      const totalReaction = Object.values(updatedResponses).reduce((sum, response) => sum + response.reactionMs, 0);
      const accuracy = Math.round((correctCount / total) * 100);
      const reactionTime = Object.values(updatedResponses).length
        ? Math.round(totalReaction / Object.values(updatedResponses).length)
        : prev.reactionTime;
      return { ...prev, accuracy, reactionTime, responses: updatedResponses };
    });
  };

  const endSession = () => {
    setCurrentSession((prev) => {
      if (!prev) return prev;
      const feedback = prev.accuracy > 80 ? 'Outstanding recall performance' : prev.accuracy > 60 ? 'Solid progress' : 'Keep training daily';
      const completeSession = { ...prev, feedback };
      setSessions((existing) => [completeSession, ...existing].slice(0, 30));
      return undefined;
    });
  };

  const value = useMemo(
    () => ({ sessions, currentSession, startSession, completeExercise, endSession, getAdaptiveExercises }),
    [sessions, currentSession]
  );

  return <TrainingContext.Provider value={value}>{children}</TrainingContext.Provider>;
}

export const useTraining = () => {
  const ctx = useContext(TrainingContext);
  if (!ctx) throw new Error('useTraining must be used within TrainingProvider');
  return ctx;
};
