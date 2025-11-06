import { MemoryAssessmentResult } from '@/types';
import { v4 as uuid } from 'uuid';

export interface AssessmentInput {
  visualCorrect: number;
  visualTotal: number;
  numericCorrect: number;
  numericTotal: number;
  verbalCorrect: number;
  verbalTotal: number;
  durationSeconds: number;
}

export const computeAssessment = (input: AssessmentInput): MemoryAssessmentResult => {
  const visualScore = normalize(input.visualCorrect, input.visualTotal);
  const numericScore = normalize(input.numericCorrect, input.numericTotal);
  const verbalScore = normalize(input.verbalCorrect, input.verbalTotal);
  const overallIndex = Math.round((visualScore + numericScore + verbalScore) / 3);

  return {
    id: uuid(),
    createdAt: new Date().toISOString(),
    visualScore,
    numericScore,
    verbalScore,
    overallIndex,
    durationSeconds: input.durationSeconds
  };
};

const normalize = (correct: number, total: number) => {
  if (total === 0) return 0;
  return Math.min(100, Math.max(0, Math.round((correct / total) * 100)));
};
