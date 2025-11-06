'use client';

import { CheckIcon } from '@heroicons/react/24/outline';
import clsx from 'clsx';
import { PaymentPlan } from '@/types';

const plans: PaymentPlan[] = [
  {
    id: 'free',
    price: 0,
    currency: 'INR',
    label: 'Free',
    description: 'Get started with daily workouts and baseline analytics.',
    features: ['Daily 10-minute training', 'Monthly Memory Index report', 'Leaderboards access']
  },
  {
    id: 'premium-monthly',
    price: 199,
    currency: 'INR',
    label: 'Premium Monthly',
    description: 'Unlock full AI coaching, SRS mastery, and notifications.',
    features: ['All Free features', 'Spaced repetition deck builder', 'Advanced analytics & PDF exports', 'Priority AI insights']
  },
  {
    id: 'premium-yearly',
    price: 1999,
    currency: 'INR',
    label: 'Premium Yearly',
    description: 'Best value for serious memory athletes and lifelong learners.',
    features: ['Everything in Premium', '2 months free', 'VIP coaching office hours']
  }
];

const getRazorpayPlanId = (id: PaymentPlan['id']) => {
  if (id === 'premium-monthly') return process.env.NEXT_PUBLIC_RAZORPAY_MONTHLY_PLAN_ID ?? 'plan_monthly_demo';
  if (id === 'premium-yearly') return process.env.NEXT_PUBLIC_RAZORPAY_YEARLY_PLAN_ID ?? 'plan_yearly_demo';
  return null;
};

export default function PricingPlans({ className }: { className?: string }) {
  const createCheckout = async (plan: PaymentPlan) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => {
      const Razorpay = (window as any).Razorpay;
      if (!Razorpay) return;
      const rzp = new Razorpay({
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? 'rzp_test_demo',
        subscription_id: getRazorpayPlanId(plan.id),
        name: 'MemoryCoach AI',
        description: plan.description,
        notes: { plan: plan.id }
      });
      rzp.open();
    };
    document.body.appendChild(script);
  };

  return (
    <section className={clsx('rounded-3xl border border-white/10 bg-slate-900/70 p-10 shadow-2xl', className)}>
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-3xl font-semibold text-white">Flexible plans that scale with your focus</h2>
          <p className="mt-2 max-w-2xl text-slate-300">
            Start free, upgrade when you crave deeper insights. Monthly or yearly billing available with Razorpay or Stripe.
          </p>
        </div>
        <span className="rounded-full bg-brand/20 px-4 py-2 text-sm font-semibold text-brand-light">
          Premium unlocks AI coaching + SRS mastery
        </span>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={clsx(
              'flex flex-col rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur',
              plan.id !== 'free' && 'relative shadow-lg shadow-brand/20'
            )}
          >
            {plan.id === 'premium-yearly' && (
              <span className="absolute right-6 top-6 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
                Best value
              </span>
            )}
            <h3 className="text-xl font-semibold text-white">{plan.label}</h3>
            <p className="mt-1 text-sm text-slate-300">{plan.description}</p>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-3xl font-bold text-white">
                {plan.currency === 'INR' ? '₹' : '$'}
                {plan.price}
              </span>
              {plan.id !== 'free' && <span className="text-sm text-slate-400">{plan.id === 'premium-monthly' ? '/month' : '/year'}</span>}
            </div>
            <ul className="mt-6 space-y-3 text-sm text-slate-200">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <CheckIcon className="mt-0.5 h-4 w-4 text-accent" />
                  {feature}
                </li>
              ))}
            </ul>
            <button
              onClick={() => (plan.id === 'free' ? (window.location.href = '/auth') : createCheckout(plan))}
              className="mt-8 inline-flex items-center justify-center rounded-full bg-brand px-4 py-2 font-semibold text-white shadow-brand/50 transition hover:bg-brand-dark"
            >
              {plan.id === 'free' ? 'Start for free' : 'Upgrade now'}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
