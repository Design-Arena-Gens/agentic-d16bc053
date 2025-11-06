import { MemoryAssessmentResult } from '@/types';

const KEY_PREFIX = 'memorycoach-assessments-';

const readStore = (userId: string): MemoryAssessmentResult[] => {
  if (typeof window === 'undefined') return [];
  const raw = window.localStorage.getItem(`${KEY_PREFIX}${userId}`);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as MemoryAssessmentResult[];
  } catch (error) {
    console.warn('Failed to parse assessments', error);
    return [];
  }
};

const writeStore = (userId: string, data: MemoryAssessmentResult[]) => {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(`${KEY_PREFIX}${userId}`, JSON.stringify(data));
};

export const saveAssessment = async (userId: string, result: MemoryAssessmentResult) => {
  const existing = readStore(userId);
  writeStore(userId, [result, ...existing]);
};

export const listAssessments = async (userId: string) => {
  return readStore(userId);
};

export const listAssessmentsByDate = async (userId: string, start: Date, end: Date) => {
  return readStore(userId).filter((assessment) => {
    const created = new Date(assessment.createdAt);
    return created >= start && created <= end;
  });
};
