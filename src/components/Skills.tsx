import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BriefcaseBusiness, CheckCircle2, Database, Users } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { skillCategories } from '../data/content';

const categoryIcons: Record<string, typeof BriefcaseBusiness> = {
  business: BriefcaseBusiness,
  technical: Database,
  professional: Users,
};

export default function Skills() {
  const [filter, setFilter] = useState<string>('all');
  const visible = skillCategories.filter((c) => filter === 'all' || c.id === filter);

  return (
    <section id="skills" className="scroll-mt-24 bg-white/60 py-20 dark:bg-white/[0.015] lg:py-28" aria-label="Skills and expertise">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Skills & Expertise"
          title="Capabilities that"
          accent="bridge business & tech."
          description="Organized by discipline — from requirements and process modeling to SQL, data analysis, and the professional skills that tie it all together."
        />

        <Reveal>
          <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter skill categories">
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`rounded-full px-4.5 py-2.5 text-sm font-semibold transition-all ${
                filter === 'all'
                  ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                  : 'border border-zinc-300 bg-white text-zinc-600 hover:border-accent hover:text-accent dark:border-white/15 dark:bg-white/5 dark:text-zinc-300'
              }`}
              style={{ paddingLeft: '1.125rem', paddingRight: '1.125rem' }}
            >
              All skills
            </button>
            {skillCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={filter === category.id}
                onClick={() => setFilter(category.id)}
                className={`rounded-full py-2.5 text-sm font-semibold transition-all ${
                  filter === category.id
                    ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                    : 'border border-zinc-300 bg-white text-zinc-600 hover:border-accent hover:text-accent dark:border-white/15 dark:bg-white/5 dark:text-zinc-300'
                }`}
                style={{ paddingLeft: '1.125rem', paddingRight: '1.125rem' }}
              >
                {category.title}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="grid gap-4 sm:gap-5 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((category) => {
              const Icon = categoryIcons[category.id] ?? BriefcaseBusiness;
              return (
                <motion.article
                  key={category.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  className="group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-pop dark:border-white/10 dark:bg-coal dark:shadow-none dark:hover:border-accent/60 sm:p-7"
                >
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-white dark:bg-accent/15">
                    <Icon size={22} />
                  </span>
                  <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-white">{category.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{category.blurb}</p>

                  <ul className="mt-6 space-y-1">
                    {category.skills.map((skill, i) => (
                      <motion.li
                        key={skill}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.08 * i + 0.1, duration: 0.3 }}
                        className="flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 text-[15px] font-medium text-zinc-800 transition-colors hover:bg-zinc-50 dark:text-zinc-200 dark:hover:bg-white/5"
                      >
                        <CheckCircle2 size={17} className="shrink-0 text-accent" aria-hidden="true" />
                        {skill}
                        <span
                          className="ml-auto h-1 rounded-full bg-accent/30 transition-all duration-500 group-hover:bg-accent/60"
                          style={{ width: `${44 - i * 7}px` }}
                          aria-hidden="true"
                        />
                      </motion.li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1}>
          <p className="mt-6 text-sm text-zinc-400 dark:text-zinc-500">
            Skill levels intentionally shown without percentages — this portfolio lists capabilities actually in
            development through coursework, projects, and internship experience.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
