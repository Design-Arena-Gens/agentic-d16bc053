'use client';

const testimonials = [
  {
    name: 'Ishita, IIT Aspirant',
    quote:
      'MemoryCoach AI made revision chunks insanely effective. My recall speed doubled and I maintain a 24-day streak!',
    result: '+18 Memory Index',
    language: 'English'
  },
  {
    name: 'Rahul, Product Manager',
    quote:
      'The 10-minute workouts fit perfectly between meetings. Adaptive feedback keeps me focused and calm.',
    result: '2x faster task switching',
    language: 'English'
  },
  {
    name: 'Ananya, UPSC Aspirant',
    quote:
      'Hindi interface + spaced repetition cards helped me master 200+ topics. Notifications nudge me when I skip.',
    result: 'Top 5% leaderboard',
    language: 'हिंदी'
  }
];

export default function Testimonials({ className }: { className?: string }) {
  return (
    <section className={className}>
      <h2 className="text-3xl font-semibold text-white">Loved by memory athletes everywhere</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <article key={testimonial.name} className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur">
            <p className="text-sm text-slate-200">“{testimonial.quote}”</p>
            <div className="mt-4 flex items-center justify-between text-sm text-slate-400">
              <span>{testimonial.name}</span>
              <span>{testimonial.result}</span>
            </div>
            <span className="mt-2 inline-flex rounded-full bg-brand/20 px-3 py-1 text-xs text-brand-light">
              {testimonial.language}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
