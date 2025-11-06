'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/providers/use-auth';
import { useRouter } from 'next/navigation';
import clsx from 'clsx';

interface AdminMetric {
  label: string;
  value: string;
  trend: string;
}

const metrics: AdminMetric[] = [
  { label: 'Total users', value: '1,842', trend: '+12% MoM' },
  { label: 'Active users', value: '1,124', trend: '+7.4% WoW' },
  { label: 'Premium ratio', value: '32%', trend: '+5% vs last month' }
];

const mockExercises = [
  { id: 'word-sprint', title: 'Word Sprint (New)', level: 'Intermediate', updatedAt: 'Today' },
  { id: 'pattern-zen', title: 'Pattern Zen', level: 'Advanced', updatedAt: '2 days ago' }
];

export default function AdminPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [announcements, setAnnouncements] = useState<string[]>([
    'Welcome the new Focus Falcon badge!',
    'Hindi onboarding updates rolling out next week.'
  ]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!user) router.push('/auth');
  }, [user, router]);

  const addAnnouncement = () => {
    setAnnouncements((prev) => [message, ...prev]);
    setMessage('');
  };

  return (
    <div className="px-6 py-12">
      <h1 className="text-3xl font-semibold text-white">Admin Control Tower</h1>
      <p className="mt-2 text-sm text-slate-300">Monitor growth, push new exercises, and engage your users.</p>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {metrics.map((metric) => (
          <div key={metric.label} className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 text-white">
            <p className="text-sm text-slate-300">{metric.label}</p>
            <p className="mt-3 text-3xl font-semibold">{metric.value}</p>
            <p className="text-xs text-emerald-300">{metric.trend}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white">
          <h2 className="text-xl font-semibold">Training exercise manager</h2>
          <div className="mt-4 space-y-4 text-sm text-slate-200">
            {mockExercises.map((exercise) => (
              <div
                key={exercise.id}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-4"
              >
                <div>
                  <p className="font-semibold">{exercise.title}</p>
                  <p className="text-xs text-slate-400">{exercise.level} · {exercise.updatedAt}</p>
                </div>
                <button className="rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white">Update</button>
              </div>
            ))}
          </div>
        </section>
        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white">
          <h2 className="text-xl font-semibold">Announcements & push notifications</h2>
          <div className="mt-4 space-y-3">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a motivational push notification..."
              className="w-full rounded-2xl border border-white/10 bg-white/10 p-3 text-sm text-white"
            />
            <button onClick={addAnnouncement} className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white">
              Publish update
            </button>
          </div>
          <div className="mt-6 space-y-4">
            {announcements.map((announcement, index) => (
              <div key={index} className="rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-sm text-slate-200">
                {announcement}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
