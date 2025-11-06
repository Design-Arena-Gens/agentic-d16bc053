'use client';

import Link from 'next/link';
import { ArrowRightIcon } from '@heroicons/react/24/outline';

interface Props {
  title: string;
  description: string;
  href: string;
}

export default function GradientCard({ title, description, href }: Props) {
  return (
    <Link
      href={href}
      className="gradient-card group flex flex-col justify-between rounded-3xl p-6 text-slate-900 transition hover:scale-[1.02] hover:shadow-lg hover:shadow-brand/30"
    >
      <div>
        <h3 className="text-xl font-semibold">{title}</h3>
        <p className="mt-2 text-sm text-slate-700">{description}</p>
      </div>
      <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand">
        Explore
        <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}
