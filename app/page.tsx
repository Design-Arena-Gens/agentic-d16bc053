'use client';

import Link from 'next/link';
import { ArrowRightIcon, SparklesIcon } from '@heroicons/react/24/outline';
import { useLanguage } from '@/providers/use-language';
import ModuleHighlights from '@/components/dashboard/ModuleHighlights';
import PricingPlans from '@/components/dashboard/PricingPlans';
import Testimonials from '@/components/dashboard/Testimonials';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';
import GradientCard from '@/components/common/GradientCard';

const heroStats = [
  { value: '10m', label: 'Avg daily workout' },
  { value: '82%', label: 'Accuracy boost in 30 days' },
  { value: '4.8/5', label: 'User rating' }
];

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <main className="px-6 pb-24">
      <header className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand to-accent p-10 shadow-2xl transition duration-500 hover:shadow-brand/40">
        <LanguageSwitcher className="absolute right-6 top-6" />
        <div className="grid gap-6 md:grid-cols-[2fr,1fr] md:items-center">
          <div className="space-y-6 text-white">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-medium">
              <SparklesIcon className="h-4 w-4" />
              MemoryCoach AI
            </span>
            <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
              {t('welcome')} 🧠
            </h1>
            <p className="max-w-xl text-lg text-white/90">
              {t('subtitle')}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/auth"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-brand shadow-lg shadow-brand/40"
              >
                {t('startTraining')}
                <ArrowRightIcon className="h-5 w-5" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 font-semibold text-white"
              >
                {t('continue')}
              </Link>
            </div>
          </div>
          <div className="rounded-3xl bg-white/90 p-6 shadow-2xl backdrop-blur md:h-full">
            <h3 className="text-lg font-semibold text-brand-dark">Personalized today</h3>
            <p className="mt-2 text-sm text-slate-600">
              Adaptive exercises based on your latest Memory Index Score.
            </p>
            <div className="mt-6 space-y-4">
              {heroStats.map((stat) => (
                <div key={stat.label} className="flex items-center justify-between rounded-2xl bg-brand/10 px-4 py-3">
                  <span className="text-sm font-medium text-brand-dark">{stat.label}</span>
                  <span className="text-xl font-semibold text-brand-dark">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section className="mt-16 grid gap-6 md:grid-cols-3">
        <GradientCard title="Memory Assessment" description="5-minute Neuroscience baseline" href="/assessment" />
        <GradientCard title="10-minute Workout" description="Daily AI-powered training" href="/training" />
        <GradientCard title="Progress HQ" description="Analytics, SRS & rewards" href="/dashboard" />
      </section>

      <ModuleHighlights className="mt-16" />
      <PricingPlans className="mt-16" />
      <Testimonials className="mt-16" />
    </main>
  );
}
