import { Briefcase, Compass, GraduationCap, Lightbulb, Target, User } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { education, experience, profile } from '../data/content';

const card =
  'group relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-pop dark:border-white/10 dark:bg-coal dark:shadow-none dark:hover:border-accent/60 sm:p-7';

function CardIcon({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-white dark:bg-accent/15">
      {children}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-20 lg:py-28" aria-label="About Junel Azares">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Business mind,"
          accent="technical foundation."
          description="A Computer Science student building a career in business analysis — where structured thinking meets real-world problem solving."
        />

        <div className="grid gap-4 md:grid-cols-6 sm:gap-5">
          <Reveal className="md:col-span-4" delay={0}>
            <article className={`${card} h-full`}>
              <CardIcon>
                <User size={20} />
              </CardIcon>
              <h3 className="font-display text-xl font-bold text-zinc-950 dark:text-white">Who I am</h3>
              <p className="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-400">{profile.intro}</p>
              <p className="mt-3 font-medium leading-relaxed text-zinc-700 dark:text-zinc-300">{profile.goal}</p>
            </article>
          </Reveal>

          <Reveal className="md:col-span-2" delay={0.08}>
            <article className="group relative h-full overflow-hidden rounded-3xl bg-zinc-950 p-6 text-white shadow-carddark transition-all duration-300 hover:-translate-y-1 sm:p-7">
              <div className="bg-dots absolute inset-0 opacity-50" aria-hidden="true" />
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-accent/40 blur-2xl" aria-hidden="true" />
              <div className="relative">
                <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-accent text-white">
                  <Compass size={20} />
                </span>
                <h3 className="font-display text-xl font-bold">Career direction</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                  Growing into a business analyst who can speak both languages — business goals and technical
                  solutions — and translate between them with clarity.
                </p>
                <p className="mt-5 font-display text-4xl font-extrabold tracking-tight">
                  BA<span className="text-accent-bright">.</span>
                </p>
              </div>
            </article>
          </Reveal>

          <Reveal className="md:col-span-2" delay={0}>
            <article className={`${card} h-full`}>
              <CardIcon>
                <GraduationCap size={20} />
              </CardIcon>
              <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white">{education.school}</h3>
              <p className="mt-1.5 text-sm font-medium text-accent">{education.degree}</p>
              <p className="mt-2 inline-flex rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600 dark:bg-white/10 dark:text-zinc-300">
                {education.level}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{education.points[0]}</p>
            </article>
          </Reveal>

          <Reveal className="md:col-span-2" delay={0.08}>
            <article className={`${card} h-full`}>
              <CardIcon>
                <Briefcase size={20} />
              </CardIcon>
              <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white">{experience.role}</h3>
              <p className="mt-1.5 text-sm font-medium text-accent">{experience.company}</p>
              <p className="mt-2 inline-flex rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600 dark:bg-white/10 dark:text-zinc-300">
                {experience.type} · {profile.location}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                Applying analytical and communication skills in a professional setting.
              </p>
            </article>
          </Reveal>

          <Reveal className="md:col-span-2" delay={0.16}>
            <article className={`${card} h-full`}>
              <CardIcon>
                <Lightbulb size={20} />
              </CardIcon>
              <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-white">Professional interests</h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                <li className="flex gap-2">
                  <Target size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" /> Process improvement
                </li>
                <li className="flex gap-2">
                  <Target size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" /> Data-driven decisions
                </li>
                <li className="flex gap-2">
                  <Target size={15} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" /> Technology that improves how businesses work
                </li>
              </ul>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
