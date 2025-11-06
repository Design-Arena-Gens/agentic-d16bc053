'use client';

import clsx from 'clsx';
import { useLanguage } from '@/providers/use-language';

export default function LanguageSwitcher({ className }: { className?: string }) {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      className={clsx(
        'flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white shadow-lg backdrop-blur transition hover:bg-white/20',
        className
      )}
      onClick={toggleLanguage}
    >
      <span>{language === 'en' ? 'हिंदी' : 'English'}</span>
    </button>
  );
}
