'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/providers/use-auth';
import { useLanguage } from '@/providers/use-language';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';

const goals = ['Crack exams', 'Sharpen focus', 'Memory wellness'] as const;

export default function OnboardingPage() {
  const { user, refreshProfile } = useAuth();
  const { language, setLanguage } = useLanguage();
  const router = useRouter();
  const [age, setAge] = useState(user?.age ?? 24);
  const [goal, setGoal] = useState<string>(user?.goal ?? goals[0]);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!user) {
      router.push('/auth');
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ age, goal, preferredLanguage: language })
      });
      if (!response.ok) throw new Error('Failed onboarding');
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(
          `memorycoach-profile-${user.uid}`,
          JSON.stringify({ age, goal, preferredLanguage: language, uid: user.uid })
        );
      }
      await refreshProfile();
      router.push('/assessment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold text-white">Let&apos;s personalize your training</h1>
          <LanguageSwitcher />
        </div>
        <p className="mt-2 text-sm text-slate-400">Tell us about yourself so MemoryCoach AI can tailor workouts and reminders.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <div>
            <label className="text-sm font-medium text-slate-200">Age</label>
            <input
              type="number"
              min={10}
              max={90}
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white focus:outline-none"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-slate-200">Preferred language</label>
            <select
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white focus:outline-none"
              value={language}
              onChange={(e) => setLanguage(e.target.value as 'en' | 'hi')}
            >
              <option value="en">English</option>
              <option value="hi">हिंदी</option>
            </select>
          </div>
        </div>

        <div className="mt-6">
          <label className="text-sm font-medium text-slate-200">Primary goal</label>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {goals.map((item) => (
              <button
                key={item}
                onClick={() => setGoal(item)}
                className={`rounded-2xl border px-4 py-3 text-sm font-medium transition ${
                  goal === item
                    ? 'border-brand bg-brand/20 text-brand-light'
                    : 'border-white/10 bg-white/5 text-slate-200 hover:border-brand/30 hover:bg-brand/10'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={submit}
          disabled={loading}
          className="mt-8 w-full rounded-full bg-accent py-3 font-semibold text-white shadow-lg shadow-accent/40"
        >
          Continue to baseline assessment
        </button>
      </div>
    </div>
  );
}
