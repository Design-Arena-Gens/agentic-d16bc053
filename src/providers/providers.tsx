'use client';

import { ThemeProvider } from 'next-themes';
import { LanguageProvider } from '@/providers/use-language';
import { AuthProvider } from '@/providers/use-auth';
import { TrainingProvider } from '@/providers/use-training';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <LanguageProvider>
        <AuthProvider>
          <TrainingProvider>{children}</TrainingProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
