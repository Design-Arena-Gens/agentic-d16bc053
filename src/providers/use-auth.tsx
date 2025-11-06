'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { v4 as uuid } from 'uuid';

export interface UserProfile {
  uid: string;
  email?: string | null;
  displayName?: string | null;
  photoURL?: string | null;
  age?: number;
  goal?: string;
  preferredLanguage?: 'en' | 'hi';
  createdAt?: Date;
  tier?: 'free' | 'premium';
}

interface AuthContextValue {
  user: UserProfile | null;
  loading: boolean;
  loginWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  signupWithEmail: (email: string, password: string) => Promise<void>;
  sendMagicLink: (email: string) => Promise<void>;
  completeEmailLinkLogin: (email: string, code: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const STORAGE_KEY = 'memorycoach-active-user';

const loadLocalProfile = (): UserProfile | null => {
  if (typeof window === 'undefined') return null;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return { ...parsed, createdAt: parsed.createdAt ? new Date(parsed.createdAt) : new Date() };
  } catch (error) {
    console.warn('Failed to parse profile', error);
    return null;
  }
};

const persistLocalProfile = (profile: UserProfile) => {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...profile, createdAt: profile.createdAt?.toISOString() }));
};

const clearLocalProfile = () => {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(STORAGE_KEY);
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const profile = loadLocalProfile();
    if (profile) setUser(profile);
    setLoading(false);
  }, []);

  const persistAndSet = (profile: UserProfile) => {
    const enriched: UserProfile = {
      tier: 'free',
      createdAt: profile.createdAt ?? new Date(),
      preferredLanguage: profile.preferredLanguage ?? 'en',
      ...profile
    };
    persistLocalProfile(enriched);
    setUser(enriched);
  };

  const loginWithGoogle = async () => {
    persistAndSet({
      uid: `google-${uuid()}`,
      displayName: 'Memory Explorer',
      email: 'you@memorycoach.ai',
      photoURL: 'https://i.pravatar.cc/120?img=68'
    });
  };

  const loginWithEmail = async (email: string) => {
    persistAndSet({ uid: `email-${email}`, email });
  };

  const signupWithEmail = async (email: string) => {
    persistAndSet({ uid: `signup-${uuid()}`, email });
  };

  const sendMagicLink = async (email: string) => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('memorycoach-pending-email', email);
      alert('Magic link sent! Enter the code 424242 to finish login.');
    }
  };

  const completeEmailLinkLogin = async (email: string, code: string) => {
    if (code === '424242') {
      persistAndSet({ uid: `otp-${email}`, email });
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem('memorycoach-pending-email');
      }
    } else {
      alert('Invalid code. Try again.');
    }
  };

  const logout = async () => {
    clearLocalProfile();
    setUser(null);
  };

  const refreshProfile = async () => {
    const profile = loadLocalProfile();
    if (profile) setUser(profile);
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      loginWithGoogle,
      loginWithEmail,
      signupWithEmail,
      sendMagicLink,
      completeEmailLinkLogin,
      logout,
      refreshProfile
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
