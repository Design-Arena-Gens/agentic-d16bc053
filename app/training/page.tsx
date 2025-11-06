'use client';

import { useEffect, useState } from 'react';
import { useTraining } from '@/providers/use-training';
import { useAuth } from '@/providers/use-auth';
import { useRouter } from 'next/navigation';

export default function TrainingPage() {
  const { user } = useAuth();
  const router = useRouter();
  const { startSession, currentSession, completeExercise, endSession } = useTraining();
  const [activeExercise, setActiveExercise] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);

  useEffect(() => {
    if (!user) router.push('/auth');
  }, [user, router]);

  const launchSession = () => {
    startSession();
    setSessionStarted(true);
    setActiveExercise(0);
    setAnswer('');
    setFeedback(null);
    setStartTime(Date.now());
  };

  const submitAnswer = () => {
    if (!currentSession) return;
    const exercise = currentSession.exercises[activeExercise];
    const isCorrect = normalize(answer) === normalize(exercise.answer);
    const reactionMs = startTime ? Date.now() - startTime : 0;
    completeExercise(exercise.id, isCorrect, reactionMs);
    setFeedback(isCorrect ? 'Correct! Memory muscles engaged.' : 'Close! Review and try again tomorrow.');
    setTimeout(() => {
      if (activeExercise < currentSession.exercises.length - 1) {
        setActiveExercise((prev) => prev + 1);
        setAnswer('');
        setFeedback(null);
        setStartTime(Date.now());
      } else {
        endSession();
        setSessionStarted(false);
        router.push('/progress');
      }
    }, 1500);
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl">
        <h1 className="text-3xl font-semibold text-white">Daily 10-minute Workout</h1>
        <p className="mt-2 text-sm text-slate-300">
          Tailored exercises blend verbal, numeric, and spatial memory training. Adaptive difficulty learns from your accuracy.
        </p>

        {!sessionStarted || !currentSession ? (
          <button
            onClick={launchSession}
            className="mt-8 rounded-full bg-brand px-6 py-3 font-semibold text-white shadow-brand/30"
          >
            Begin today&apos;s workout
          </button>
        ) : (
          <div className="mt-8 space-y-6 text-white">
            <div className="flex items-center justify-between text-sm text-white/70">
              <span>{`Exercise ${activeExercise + 1} of ${currentSession.exercises.length}`}</span>
              <span>{`Difficulty Level ${currentSession.exercises[activeExercise].difficulty}`}</span>
            </div>
            <div className="rounded-3xl bg-white/10 p-6 text-sm text-slate-100">
              {currentSession.exercises[activeExercise].prompt}
            </div>
            <input
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Type your recall response"
              className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white focus:outline-none"
            />
            <button onClick={submitAnswer} className="rounded-full bg-accent px-6 py-3 font-semibold text-white shadow-accent/30">
              Submit answer
            </button>
            {feedback && <p className="text-sm text-slate-300">{feedback}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

const normalize = (value: string) => value.toLowerCase().trim();
