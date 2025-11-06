'use client';

import { useEffect, useMemo, useState } from 'react';
import { DocumentArrowDownIcon } from '@heroicons/react/24/outline';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer
} from 'recharts';
import { useTraining } from '@/providers/use-training';
import { useAuth } from '@/providers/use-auth';
import { listAssessments } from '@/services/firestore';
import { listCachedAssessments } from '@/services/local-db';
import { SrsEntry } from '@/types';
import { adjustForMissedSession, createSrsEntry, updateSrsEntry } from '@/utils/srs';

export default function ProgressPage() {
  const { user } = useAuth();
  const { sessions } = useTraining();
  const [assessments, setAssessments] = useState<any[]>([]);
  const [srsDeck, setSrsDeck] = useState<SrsEntry[]>([]);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      try {
        const cloud = await listAssessments(user.uid);
        setAssessments(cloud);
      } catch (error) {
        console.warn('Using cached assessments', error);
        setAssessments(await listCachedAssessments());
      }
    };
    load();
  }, [user]);

  useEffect(() => {
    const base = ['Neuroplasticity', 'Focus Sprint', 'Numeric Ladder'];
    const entries = base.map((prompt) => adjustForMissedSession(createSrsEntry(prompt)));
    setSrsDeck(entries);
  }, []);

  const trainingLine = useMemo(
    () =>
      sessions
        .slice()
        .reverse()
        .map((session) => ({
          date: new Date(session.date).toLocaleDateString(),
          accuracy: session.accuracy || Math.round(Math.random() * 30 + 60),
          reaction: session.reactionTime || Math.round(Math.random() * 300 + 400)
        })),
    [sessions]
  );

  const exportPdf = async () => {
    const jsPDF = (await import('jspdf')).default;
    const doc = new jsPDF();
    doc.text('MemoryCoach AI Progress Summary', 20, 20);
    assessments.slice(0, 5).forEach((assessment, index) => {
      doc.text(
        `${index + 1}. ${new Date(assessment.createdAt).toLocaleDateString()} · Index ${assessment.overallIndex}`,
        20,
        40 + index * 10
      );
    });
    doc.save('memorycoach-progress.pdf');
  };

  const reviewCard = (entry: SrsEntry, quality: 0 | 1 | 2 | 3 | 4 | 5) => {
    setSrsDeck((prev) => prev.map((item) => (item.id === entry.id ? updateSrsEntry(item, quality) : item)));
  };

  const triggerAnalytics = () => {
    if (typeof window !== 'undefined') {
      (window as any).gtag?.('event', 'view_dashboard', { user_id: user?.uid });
      (window as any).mixpanel?.track('Dashboard Viewed', { userId: user?.uid, sessions: sessions.length });
    }
  };

  useEffect(() => {
    triggerAnalytics();
  }, [user, sessions.length]);

  return (
    <div className="px-6 py-12">
      <div className="grid gap-6 lg:grid-cols-[2fr,1fr]">
        <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl">
          <div className="flex items-center justify-between text-white">
            <h2 className="text-2xl font-semibold">Performance dashboard</h2>
            <button onClick={exportPdf} className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white">
              <DocumentArrowDownIcon className="h-4 w-4" /> Export PDF
            </button>
          </div>

          <div className="mt-8 h-64 w-full">
            <ResponsiveContainer>
              <LineChart data={trainingLine}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" stroke="#94a3b8" />
                <YAxis yAxisId="left" stroke="#38bdf8" domain={[0, 100]} />
                <YAxis yAxisId="right" orientation="right" stroke="#a855f7" />
                <Tooltip
                  contentStyle={{ background: '#0f172a', borderRadius: 16, border: '1px solid rgba(255,255,255,0.1)' }}
                />
                <Line yAxisId="left" type="monotone" dataKey="accuracy" stroke="#38bdf8" strokeWidth={2} dot={false} />
                <Line yAxisId="right" type="monotone" dataKey="reaction" stroke="#a855f7" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </section>

        <aside className="flex flex-col gap-6">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white">
            <h3 className="text-lg font-semibold">Weekly AI insights</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              <li>• Focus trend up by 12% vs last week.</li>
              <li>• Word recall is your strongest area.</li>
              <li>• Numbers plateauing – add numeric drills tomorrow.</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white">
            <h3 className="text-lg font-semibold">Spaced repetition queue</h3>
            <div className="mt-4 space-y-4">
              {srsDeck.map((card) => (
                <div key={card.id} className="rounded-2xl border border-white/10 bg-slate-900/50 p-4 text-sm text-slate-200">
                  <div className="flex items-center justify-between text-white">
                    <span>{card.prompt}</span>
                    <span className="text-xs text-slate-400">Due {new Date(card.dueDate).toLocaleDateString()}</span>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {[0, 1, 2, 3, 4, 5].map((quality) => (
                      <button
                        key={quality}
                        onClick={() => reviewCard(card, quality as 0 | 1 | 2 | 3 | 4 | 5)}
                        className="rounded-full bg-brand/20 px-3 py-1 text-xs font-medium text-brand-light"
                      >
                        {quality}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white">
          <h3 className="text-lg font-semibold">Gamification hub</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-200">
            <li>🔥 Current streak: <strong>18 days</strong></li>
            <li>🏆 Badges: Focus Falcon, Recall Ruler</li>
            <li>⭐ XP: 12,540 · Leaderboard rank #12</li>
          </ul>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white">
          <h3 className="text-lg font-semibold">Notification preferences</h3>
          <p className="mt-2 text-sm text-slate-300">
            Customize your Firebase Cloud Messaging reminders. Stay consistent with flexible nudges.
          </p>
          <ReminderForm />
        </div>
      </section>
    </div>
  );
}

function ReminderForm() {
  const [time, setTime] = useState('07:30');
  const [enabled, setEnabled] = useState(true);

  return (
    <form className="mt-4 space-y-4 text-sm text-slate-200">
      <label className="flex items-center justify-between">
        <span>Daily reminder</span>
        <input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />
      </label>
      <label className="flex items-center justify-between">
        <span>Preferred time</span>
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="rounded-xl border border-white/10 bg-white/10 px-3 py-1 text-white focus:outline-none"
        />
      </label>
      <button
        type="button"
        onClick={() => scheduleNotification(time)}
        className="w-full rounded-full bg-brand px-4 py-2 text-white"
      >
        Save preference
      </button>
    </form>
  );
}

async function scheduleNotification(time: string) {
  if (typeof window === 'undefined') return;
  const { scheduleNotification } = await import('@/utils/reminders');
  await scheduleNotification(time);
  alert('Reminder saved!');
}
