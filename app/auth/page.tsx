'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/providers/use-auth';
import LanguageSwitcher from '@/components/layout/LanguageSwitcher';

const tabs = ['Login', 'Sign up', 'OTP Login'] as const;

type Tab = (typeof tabs)[number];

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState<Tab>('Login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { loginWithGoogle, loginWithEmail, signupWithEmail, sendMagicLink } = useAuth();

  const handleEmailPassword = async () => {
    setLoading(true);
    try {
      if (activeTab === 'Sign up') {
        await signupWithEmail(email, password);
      } else {
        await loginWithEmail(email, password);
      }
      router.push('/onboarding');
    } finally {
      setLoading(false);
    }
  };

  const handleOtp = async () => {
    setLoading(true);
    try {
      await sendMagicLink(email);
      alert('Magic link sent! Check your inbox.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      await loginWithGoogle();
      router.push('/onboarding');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-6 py-12">
      <div className="mx-auto max-w-md rounded-3xl border border-white/10 bg-slate-900/70 p-8 shadow-2xl">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-white">Welcome back 👋</h1>
          <LanguageSwitcher />
        </div>
        <p className="mt-2 text-sm text-slate-400">Pick your preferred login method to begin your cognitive journey.</p>

        <div className="mt-6 flex gap-3 rounded-full bg-white/10 p-1 text-sm text-white">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 rounded-full px-4 py-2 ${activeTab === tab ? 'bg-white text-slate-900 shadow' : 'text-white/70'}`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-4">
          <button
            onClick={handleGoogle}
            disabled={loading}
            className="w-full rounded-full bg-white py-3 font-semibold text-slate-900 shadow-lg"
          >
            Continue with Google
          </button>
          <div className="relative text-center text-xs uppercase tracking-[0.2em] text-slate-500">
            or email
          </div>
          <div className="space-y-3">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none"
            />
            {activeTab !== 'OTP Login' && (
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:outline-none"
              />
            )}
          </div>
          {activeTab === 'OTP Login' ? (
            <button
              onClick={handleOtp}
              disabled={loading || !email}
              className="w-full rounded-full bg-brand py-3 font-semibold text-white shadow-brand/30"
            >
              Send Magic Link
            </button>
          ) : (
            <button
              onClick={handleEmailPassword}
              disabled={loading || !email || !password}
              className="w-full rounded-full bg-brand py-3 font-semibold text-white shadow-brand/30"
            >
              {activeTab === 'Sign up' ? 'Create account' : 'Log in'}
            </button>
          )}
        </div>
        <p className="mt-6 text-xs text-slate-500">
          By continuing you agree to MemoryCoach AI&apos;s terms. Data is securely stored in Firebase Firestore with offline-first
          sync.
        </p>
      </div>
    </div>
  );
}
