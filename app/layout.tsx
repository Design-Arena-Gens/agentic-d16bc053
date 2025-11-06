import type { Metadata } from 'next';
import { Poppins, Inter } from 'next/font/google';
import './globals.css';
import Providers from '@/providers/providers';

const poppins = Poppins({ subsets: ['latin'], variable: '--font-poppins', weight: ['400', '600', '700'] });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', weight: ['400', '500', '700'] });

export const metadata: Metadata = {
  title: 'MemoryCoach AI',
  description: 'AI-powered brain training for memory, focus, and recall.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="bg-slate-950 text-slate-100">
        <Providers>
          <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(91,107,255,0.14),_transparent_55%)]">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
