'use client';

import clsx from 'clsx';
import { SparklesIcon, ArrowTrendingUpIcon, BellAlertIcon, ChartBarIcon, AcademicCapIcon } from '@heroicons/react/24/outline';

const modules = [
  {
    title: 'Memory Assessment',
    description: 'Visual, numeric, and verbal tests craft your baseline Memory Index in 5 minutes.',
    icon: SparklesIcon,
    gradient: 'from-brand to-accent'
  },
  {
    title: 'Daily AI Training',
    description: 'Adaptive workouts with instant feedback, caching your best streaks offline.',
    icon: AcademicCapIcon,
    gradient: 'from-accent to-brand'
  },
  {
    title: 'Progress & Analytics',
    description: 'Beautiful dashboards revealing accuracy, reaction time, and streak insights with Mixpanel + GA hooks.',
    icon: ChartBarIcon,
    gradient: 'from-brand to-purple-500'
  },
  {
    title: 'Spaced Repetition',
    description: 'Retain more with smart scheduling tuned to the forgetting curve and automatic catch-up.',
    icon: ArrowTrendingUpIcon,
    gradient: 'from-purple-500 to-brand'
  },
  {
    title: 'Reminders & Coaching',
    description: 'Firebase Cloud Messaging keeps you consistent, delivering daily focus nudges.',
    icon: BellAlertIcon,
    gradient: 'from-brand to-rose-500'
  }
];

export default function ModuleHighlights({ className }: { className?: string }) {
  return (
    <section className={clsx('space-y-8', className)}>
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-semibold text-slate-100">What makes MemoryCoach AI unique?</h2>
          <p className="mt-2 max-w-2xl text-slate-300">
            Purpose-built for students, professionals, and seniors. Neuroscience-backed routines personalize to your journey
            and sync across devices seamlessly.
          </p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {modules.map((module) => (
          <div
            key={module.title}
            className={clsx(
              'relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60 p-6 shadow-2xl backdrop-blur',
              'transition-transform duration-300 hover:-translate-y-1 hover:shadow-brand/40'
            )}
          >
            <div className={clsx('mb-4 inline-flex rounded-full bg-gradient-to-r p-3 text-white', module.gradient)}>
              <module.icon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold text-white">{module.title}</h3>
            <p className="mt-3 text-sm text-slate-300">{module.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
