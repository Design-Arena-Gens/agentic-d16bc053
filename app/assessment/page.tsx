'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { computeAssessment } from '@/utils/assessment';
import { useAuth } from '@/providers/use-auth';
import { saveAssessment } from '@/services/firestore';
import { cacheAssessment } from '@/services/local-db';

const phases = ['Visual recall', 'Numeric recall', 'Word recall'] as const;

type Phase = (typeof phases)[number];

const prompts: Record<Phase, { prompt: string; answer: string }> = {
  'Visual recall': { prompt: '🟥 🟦 🟩 🟨 sequence (remember order)', answer: 'red blue green yellow' },
  'Numeric recall': { prompt: 'Memorize: 47 93 18 62 05', answer: '47 93 18 62 05' },
  'Word recall': { prompt: 'Remember: Neuroplasticity, Focus, Recall, Momentum', answer: 'neuroplasticity focus recall momentum' }
};

export default function AssessmentPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<Phase, string>>({
    'Visual recall': '',
    'Numeric recall': '',
    'Word recall': ''
  });
  const [startTime] = useState(() => Date.now());
  const [completed, setCompleted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const currentPhase = phases[phaseIndex];

  const progress = useMemo(() => Math.round(((phaseIndex + (completed ? 1 : 0)) / phases.length) * 100), [phaseIndex, completed]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (phaseIndex < phases.length - 1) {
        setPhaseIndex((prev) => prev + 1);
      } else {
        setCompleted(true);
      }
    }, 90_000); // 90 seconds per phase to total 4.5 minutes
    return () => clearTimeout(timer);
  }, [phaseIndex]);

  const handleNext = () => {
    if (phaseIndex < phases.length - 1) setPhaseIndex((prev) => prev + 1);
    else setCompleted(true);
  };

  const handleSubmit = async () => {
    if (!user) {
      router.push('/auth');
      return;
    }
    setSubmitting(true);
    const duration = Math.round((Date.now() - startTime) / 1000);
    const result = computeAssessment({
      visualCorrect: scoreAnswer(answers['Visual recall'], prompts['Visual recall'].answer),
      visualTotal: 1,
      numericCorrect: scoreAnswer(answers['Numeric recall'], prompts['Numeric recall'].answer),
      numericTotal: 1,
      verbalCorrect: scoreAnswer(answers['Word recall'], prompts['Word recall'].answer),
      verbalTotal: 1,
      durationSeconds: duration
    });
    try {
      await saveAssessment(user.uid, result);
    } catch (error) {
      console.warn('Falling back to offline cache', error);
      await cacheAssessment(result);
    }
    alert(`Baseline Memory Index Score: ${result.overallIndex}`);
    router.push('/training');
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl">
        <div className="flex items-center justify-between text-white">
          <h1 className="text-3xl font-semibold">Baseline Memory Assessment</h1>
          <span className="text-sm text-white/70">Progress {progress}%</span>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-gradient-to-r from-brand to-accent" style={{ width: `${progress}%` }} />
        </div>

        {!completed ? (
          <div className="mt-8 space-y-6">
            <h2 className="text-xl font-semibold text-white">{currentPhase}</h2>
            <p className="rounded-2xl bg-white/5 p-4 text-sm text-slate-200">{prompts[currentPhase].prompt}</p>
            <textarea
              value={answers[currentPhase]}
              onChange={(e) =>
                setAnswers((prev) => ({
                  ...prev,
                  [currentPhase]: e.target.value
                }))
              }
              placeholder="Type what you remember here"
              className="h-32 w-full rounded-2xl border border-white/10 bg-white/10 p-4 text-sm text-white focus:outline-none"
            />
            <div className="flex justify-end">
              <button onClick={handleNext} className="rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white">
                {phaseIndex === phases.length - 1 ? 'Finish assessment' : 'Next challenge'}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-8 space-y-6 text-white">
            <h2 className="text-xl font-semibold">Ready to see your baseline?</h2>
            <p className="text-sm text-slate-300">
              Our AI weighs your accuracy and recall speed to produce a Memory Index Score (0-100). This fuels your daily workout
              calibration, SRS spacing, and AI insights.
            </p>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="rounded-full bg-accent px-6 py-3 font-semibold text-white shadow-lg shadow-accent/40"
            >
              Reveal my Memory Index
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const scoreAnswer = (input: string, expected: string) => {
  if (!input) return 0;
  return normalizeString(input) === normalizeString(expected) ? 1 : 0;
};

const normalizeString = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
