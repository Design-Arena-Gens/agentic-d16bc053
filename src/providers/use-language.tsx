'use client';

import { createContext, useContext, useEffect, useState } from 'react';

type Language = 'en' | 'hi';
interface LanguageContextValue {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const dictionaries: Record<Language, Record<string, string>> = {
  en: {
    welcome: 'Train Your Brain in 10 Minutes a Day',
    subtitle: 'Boost memory, focus & recall with AI!',
    startTraining: 'Start Training',
    continue: 'Continue',
    onboarding: 'Onboarding',
    assessment: 'Assessment',
    dailyWorkout: 'Daily Workout',
    dashboard: 'Dashboard',
    admin: 'Admin Console',
    login: 'Login',
    signup: 'Sign up'
  },
  hi: {
    welcome: 'दिन में 10 मिनट में अपने दिमाग को प्रशिक्षित करें',
    subtitle: 'एआई के साथ स्मृति, फोकस और याददाश्त बढ़ाएं!',
    startTraining: 'प्रशिक्षण शुरू करें',
    continue: 'जारी रखें',
    onboarding: 'ऑनबोर्डिंग',
    assessment: 'आकलन',
    dailyWorkout: 'दैनिक वर्कआउट',
    dashboard: 'डैशबोर्ड',
    admin: 'एडमिन कंसोल',
    login: 'लॉगिन',
    signup: 'साइन अप'
  }
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? (localStorage.getItem('memorycoach-language') as Language | null) : null;
    if (stored) setLanguageState(stored);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    if (typeof window !== 'undefined') {
      localStorage.setItem('memorycoach-language', lang);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  const t = (key: string) => dictionaries[language]?.[key] ?? key;

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
};
