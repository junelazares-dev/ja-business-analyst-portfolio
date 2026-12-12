import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { marqueeItems, profile } from '../data/content';

const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.12 * i, duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export default function Hero() {
  const [photoOk, setPhotoOk] = useState(true);
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative overflow-hidden pt-16" aria-label="Introduction">
      <div className="bg-blueprint absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-accent/15 blur-[120px] dark:bg-accent/20"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-[-8%] h-[300px] w-[300px] rounded-full bg-accent/10 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-14 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pb-20 lg:pt-24">
        <div className="lg:col-span-7">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-zinc-600 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-zinc-300"
          >
            <span className="status-dot h-2 w-2 rounded-full bg-green-500" aria-hidden="true" />
            {profile.label}
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.04] tracking-tightest2 text-zinc-950 dark:text-white sm:text-6xl lg:text-[4.4rem]"
          >
            {profile.heroHeadingA}
            <br />
            {profile.heroHeadingB}{' '}
            <span className="relative inline-block text-accent">
              {profile.heroHeadingAccent}
              <svg
                className="absolute -bottom-2 left-0 w-full text-accent/40"
                viewBox="0 0 220 12"
                fill="none"
                aria-hidden="true"
                preserveAspectRatio="none"
              >
                <path d="M3 9C60 3 160 3 217 8" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400"
          >
            {profile.heroDescription}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-display text-sm font-bold text-white shadow-pop transition-all hover:-translate-y-0.5 hover:bg-accent-deep"
            >
              View My Projects
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white/60 px-6 py-3.5 font-display text-sm font-bold text-zinc-900 backdrop-blur transition-all hover:-translate-y-0.5 hover:border-accent hover:text-accent dark:border-white/15 dark:bg-white/5 dark:text-white dark:hover:border-accent-bright"
            >
              Let&apos;s Connect <ArrowUpRight size={17} />
            </button>
          </motion.div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={4}
            className="mt-8 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400"
          >
            <Briefcase size={15} className="text-accent" aria-hidden="true" />
            Currently: <span className="font-semibold text-zinc-800 dark:text-zinc-200">{profile.status}</span>
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-5"
        >
          <div className="animate-float-slow relative overflow-hidden rounded-[1.75rem] border border-zinc-200 bg-zinc-950 p-7 text-white shadow-carddark dark:border-white/10 sm:p-8">
            <div className="bg-dots absolute inset-0 opacity-60" aria-hidden="true" />
            <div
              className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/30 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative">
              <div className="flex items-start justify-between">
                {photoOk ? (
                  <img
                    src={profile.photo}
                    alt={`Portrait of ${profile.name}`}
                    className="h-24 w-24 rounded-3xl object-cover shadow-pop ring-2 ring-white/20 sm:h-28 sm:w-28"
                    onError={() => setPhotoOk(false)}
                  />
                ) : (
                  <div
                    className="flex h-24 w-24 items-center justify-center rounded-3xl bg-accent font-display text-4xl font-extrabold tracking-tight shadow-pop sm:h-28 sm:w-28"
                    role="img"
                    aria-label={`Profile placeholder with initials ${profile.initials}`}
                  >
                    {profile.initials}
                  </div>
                )}
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-zinc-200">
                  <span className="status-dot h-2 w-2 rounded-full bg-green-400" aria-hidden="true" />
                  Available for opportunities
                </span>
              </div>

              <h2 className="mt-6 font-display text-3xl font-extrabold tracking-tight">{profile.name}</h2>
              <p className="mt-1 text-sm font-medium uppercase tracking-[0.16em] text-accent-bright">{profile.title}</p>

              <dl className="mt-7 space-y-3 border-t border-white/10 pt-6 text-sm">
                <div className="flex items-center gap-3 text-zinc-300">
                  <GraduationCap size={17} className="shrink-0 text-accent-bright" aria-hidden="true" />
                  <dt className="sr-only">Education</dt>
                  <dd>BS Computer Science · 4th Year Student</dd>
                </div>
                <div className="flex items-center gap-3 text-zinc-300">
                  <Briefcase size={17} className="shrink-0 text-accent-bright" aria-hidden="true" />
                  <dt className="sr-only">Current role</dt>
                  <dd>Business Analyst Intern · Tidewrk, LLC.</dd>
                </div>
                <div className="flex items-center gap-3 text-zinc-300">
                  <MapPin size={17} className="shrink-0 text-accent-bright" aria-hidden="true" />
                  <dt className="sr-only">Location</dt>
                  <dd>{profile.location}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-card dark:border-white/10 dark:bg-coal sm:-left-6">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">Focus areas</p>
            <p className="mt-0.5 font-display text-sm font-bold text-zinc-900 dark:text-white">
              Requirements · Processes · Data
            </p>
          </div>
        </motion.div>
      </div>

      <div className="relative mx-auto flex max-w-7xl justify-center px-5 pb-10 sm:px-8">
        <button
          type="button"
          onClick={() => scrollTo('about')}
          className="flex flex-col items-center gap-2 text-xs font-medium tracking-[0.18em] text-zinc-400 uppercase transition-colors hover:text-accent dark:text-zinc-500"
          aria-label="Scroll down to About section"
        >
          Scroll
          <span className="flex h-9 w-6 items-start justify-center rounded-full border border-zinc-300 pt-1.5 dark:border-white/20">
            <ArrowDown size={13} className="animate-scroll-cue" />
          </span>
        </button>
      </div>

      <div
        className="relative overflow-hidden border-y border-zinc-200/80 bg-white/60 py-4 dark:border-white/10 dark:bg-white/[0.02]"
        aria-hidden="true"
      >
        <div className="animate-marquee flex w-max items-center gap-8 pr-8">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap">
              <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
