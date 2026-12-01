'use client';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';

type HackathonProps = {
  data: {
    deadline: string;
    status: string;
    deadlineText: string;
    title: string;
    titleHighlight: string;
    theme: string;
    description: string;
    stats: { value: string; label: string }[];
    countdownLabel: string;
    buttonText: string;
    buttonLink: string;
    footnote: string;
  };
};

const UNIT_LABELS = ['Days', 'Hrs', 'Mins', 'Secs'];

function getTimeLeft(deadline: number) {
  const diff = Math.max(0, deadline - Date.now());
  return {
    diff,
    values: [
      Math.floor(diff / 86_400_000),
      Math.floor((diff / 3_600_000) % 24),
      Math.floor((diff / 60_000) % 60),
      Math.floor((diff / 1000) % 60),
    ],
  };
}

export default function HackathonBanner({ data }: HackathonProps) {
  const deadline = new Date(data.deadline).getTime();
  // null until mounted so server and client render the same markup
  const [time, setTime] = useState<ReturnType<typeof getTimeLeft> | null>(null);

  useEffect(() => {
    const tick = () => setTime(getTimeLeft(deadline));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [deadline]);

  // Registrations closed: drop the section entirely
  if (time && time.diff === 0) return null;

  return (
    <section
      id="hackathon"
      aria-labelledby="hackathon-heading"
      className="relative overflow-hidden px-6 py-10 text-white md:px-13 md:py-16"
      // #22021d is where the Explore section ends and the Passes section begins
      style={{ background: '#22021d' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative mx-auto max-w-7xl rounded-[20px] p-[1.5px] md:rounded-[28px]"
        style={{ backgroundImage: 'linear-gradient(120deg, rgba(255,255,255,0.55) 0%, #A32482 35%, rgba(163,36,130,0.25) 70%, rgba(255,255,255,0.35) 100%)' }}
      >
        <div className="relative overflow-hidden rounded-[18.5px] bg-[#0c0210] md:rounded-[26.5px]">
          {/* Glows */}
          <div className="pointer-events-none absolute -left-[15%] -top-[40%] h-[90%] w-[60%] rounded-full bg-[#A32482]/35 blur-[120px]" />
          <div className="pointer-events-none absolute -bottom-[45%] right-[-10%] h-[80%] w-[50%] rounded-full bg-[#223852]/70 blur-[120px]" />

          {/* Mobile order: pitch → countdown + CTA → key facts. Desktop: pitch and facts left, CTA right. */}
          <div className="relative grid gap-6 p-5 md:gap-8 md:p-12 lg:grid-cols-[1.35fr_1fr] lg:gap-x-12 lg:gap-y-7">
            {/* Pitch */}
            <div className="flex flex-col lg:col-start-1 lg:row-start-1">
              <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-2 md:mb-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#A32482]/60 bg-[#A32482]/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-white md:text-sm">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#ff5fc8] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff5fc8]" />
                  </span>
                  {data.status}
                </span>
                <span className="text-xs font-medium uppercase tracking-[0.12em] text-white/60 md:text-sm">
                  {data.deadlineText}
                </span>
              </div>

              <h2 id="hackathon-heading" className="text-[2.25rem] font-semibold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
                {data.title}{' '}
                <span className="text-[#d46ab0]">{data.titleHighlight}</span>
              </h2>
              <p className="mt-2 text-base font-semibold leading-snug text-white md:mt-4 md:text-2xl">
                {data.theme}
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70 md:text-lg">
                {data.description}
              </p>
            </div>

            {/* Countdown + CTA */}
            <div className="flex flex-col justify-center rounded-3xl border border-white/10 bg-black/30 p-4 backdrop-blur-md md:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1">
              <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-white/60 md:text-sm">
                {data.countdownLabel}
              </p>
              <div className="mt-3 grid grid-cols-4 gap-2 md:mt-4 md:gap-3" role="timer" aria-live="off">
                {UNIT_LABELS.map((label, i) => (
                  <div key={label} className="flex flex-col items-center rounded-xl border border-white/10 bg-white/[0.04] py-3 md:rounded-2xl md:py-4">
                    <span className="text-2xl font-semibold tabular-nums leading-none md:text-4xl">
                      {time ? String(time.values[i]).padStart(2, '0') : '--'}
                    </span>
                    <span className="mt-2 text-[10px] font-medium uppercase tracking-[0.12em] text-white/50 md:text-xs">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href={data.buttonLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 flex h-14 w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#A32482] px-6 text-base font-bold text-white shadow-xl shadow-purple-900/40 transition-all hover:bg-[#8e1f7c] active:scale-[0.98] md:mt-6 md:h-16 md:text-lg"
              >
                {data.buttonText}
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <p className="mt-3 text-center text-xs leading-relaxed text-white/55 md:mt-4 md:text-sm">
                {data.footnote}
              </p>
            </div>

            {/* Key facts */}
            <dl className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4 lg:grid-cols-2 xl:grid-cols-4 lg:col-start-1 lg:row-start-2">
              {data.stats.map((s) => (
                <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3 backdrop-blur-sm md:px-4 md:py-4">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block text-2xl font-semibold leading-none md:text-3xl">{s.value}</span>
                    <span className="mt-1.5 block text-xs leading-snug text-white/60 md:mt-2 md:text-sm">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
