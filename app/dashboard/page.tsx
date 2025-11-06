'use client';

import Link from 'next/link';
import { useTraining } from '@/providers/use-training';
import { useAuth } from '@/providers/use-auth';
import { useLanguage } from '@/providers/use-language';

export default function DashboardPage() {
  const { sessions } = useTraining();
  const { user } = useAuth();
  const { language } = useLanguage();

  const latest = sessions[0];

  return (
    <div className="px-6 py-12 text-white">
      <header className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-gradient-to-br from-brand/40 to-accent/40 p-8 shadow-2xl backdrop-blur md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Welcome back{user?.displayName ? `, ${user.displayName}` : ''}!</h1>
          <p className="mt-2 max-w-xl text-sm text-slate-200">
            Language preference: {language === 'en' ? 'English' : 'हिंदी'} · Next session ready in 10 minutes. Stay consistent to keep your streak alive.
          </p>
        </div>
        <Link href="/training" className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-lg">
          Jump into workout
        </Link>
      </header>

      <section className="mt-10 grid gap-6 md:grid-cols-3">
        <DashboardCard title="Memory Index" value={latest?.accuracy ? `${latest.accuracy}` : '72'} badge="AI Projected" />
        <DashboardCard title="Reaction Time" value={latest?.reactionTime ? `${latest.reactionTime}ms` : '530ms'} badge="Last session" />
        <DashboardCard title="Streak" value="18 days" badge="Keep it up" />
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-semibold">Today&apos;s focus</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            <li>• Word recall sprint (Level 3)</li>
            <li>• Pattern recognition dual n-back</li>
            <li>• Numeric ladder challenge</li>
          </ul>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-xl font-semibold">Upcoming spaced reviews</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-200">
            <li>Tomorrow: Focus sequences (strength 2.8)</li>
            <li>In 2 days: Visual grid memory (strength 2.2)</li>
            <li>In 4 days: Long-form recall (strength 3.1)</li>
          </ul>
        </div>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-3">
        <InsightCard
          title="AI insights"
          description="You recall words 18% faster than last week. Keep balancing numeric drills to boost total score."
        />
        <InsightCard title="Mixpanel trends" description="Retention day-1 at 44% (target 40%). Conversion at 3%." />
        <InsightCard title="Motivation" description="“Don’t just remember — master your memory!”" />
      </section>
    </div>
  );
}

function DashboardCard({ title, value, badge }: { title: string; value: string; badge: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="flex items-center justify-between text-sm text-slate-300">
        <span>{title}</span>
        <span className="rounded-full bg-brand/20 px-3 py-1 text-xs text-brand-light">{badge}</span>
      </div>
      <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
    </div>
  );
}

function InsightCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-slate-200">
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-2">{description}</p>
    </div>
  );
}
