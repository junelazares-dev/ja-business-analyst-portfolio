import { AlertCircle, Briefcase, GraduationCap } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { PLACEHOLDER, education, experience } from '../data/content';

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 bg-white/60 py-20 dark:bg-white/[0.015] lg:py-28" aria-label="Professional experience and education">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Experience & Education"
          title="The journey so far."
          description="Professional internship experience alongside a Computer Science degree — theory and practice developing together."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal>
            <article className="group relative h-full overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-pop dark:border-white/10 dark:bg-coal dark:shadow-none sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-white shadow-pop">
                  <Briefcase size={21} />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
                    {experience.role}
                  </h3>
                  <p className="mt-1 font-semibold text-accent">{experience.company}</p>
                  <p className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-zinc-100 px-3 py-1 text-zinc-600 dark:bg-white/10 dark:text-zinc-300">
                      {experience.type}
                    </span>
                    <span className="rounded-full bg-zinc-100 px-3 py-1 text-zinc-600 dark:bg-white/10 dark:text-zinc-300">
                      {experience.dates}
                    </span>
                  </p>
                </div>
              </div>

              <div className="relative mt-8 border-l-2 border-zinc-200 pl-6 dark:border-white/10">
                <span className="absolute -left-[7px] top-0 h-3 w-3 rounded-full bg-accent ring-4 ring-accent/20" aria-hidden="true" />
                <ul className="space-y-3">
                  {experience.points.map((point) =>
                    point === PLACEHOLDER ? (
                      <li
                        key={point}
                        className="flex items-start gap-2 rounded-xl border border-dashed border-amber-400/60 bg-amber-50 px-3.5 py-2.5 text-sm italic text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"
                      >
                        <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                        Add specific responsibilities &amp; achievements here.
                      </li>
                    ) : (
                      <li key={point} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {point}
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.12}>
            <article className="group relative h-full overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-pop dark:border-white/10 dark:bg-coal dark:shadow-none sm:p-8">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-zinc-950 text-white transition-colors group-hover:bg-accent dark:bg-white dark:text-zinc-950 dark:group-hover:bg-accent dark:group-hover:text-white">
                  <GraduationCap size={21} />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
                    {education.school}
                  </h3>
                  <p className="mt-1 font-semibold text-accent">{education.degree}</p>
                  <p className="mt-2">
                    <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600 dark:bg-white/10 dark:text-zinc-300">
                      {education.level}
                    </span>
                  </p>
                </div>
              </div>

              <div className="relative mt-8 border-l-2 border-zinc-200 pl-6 dark:border-white/10">
                <span className="absolute -left-[7px] top-0 h-3 w-3 rounded-full bg-accent ring-4 ring-accent/20" aria-hidden="true" />
                <ul className="space-y-3">
                  {education.points.map((point) =>
                    point === PLACEHOLDER ? (
                      <li
                        key={point}
                        className="flex items-start gap-2 rounded-xl border border-dashed border-amber-400/60 bg-amber-50 px-3.5 py-2.5 text-sm italic text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"
                      >
                        <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                        Add coursework, honors, or organizations here.
                      </li>
                    ) : (
                      <li key={point} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {point}
                      </li>
                    ),
                  )}
                  <li className="flex items-start gap-2.5 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-300">
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    Building foundations in systems analysis, databases, and software development.
                  </li>
                </ul>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
