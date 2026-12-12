import {
  ArrowUpRight,
  BarChart3,
  ClipboardList,
  Database,
  Network,
  PenTool,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { services } from '../data/content';

const icons: Record<string, LucideIcon> = {
  ClipboardList,
  Workflow,
  Database,
  BarChart3,
  Network,
  PenTool,
};

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 py-20 lg:py-28" aria-label="Services and capabilities">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Services & Capabilities"
          title="What I can do"
          accent="for your team."
          description="Practical business analysis services — from understanding the problem to documenting and designing the solution."
        />

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = icons[service.icon] ?? ClipboardList;
            return (
              <Reveal key={service.title} delay={0.06 * (i % 3)}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-pop dark:border-white/10 dark:bg-coal dark:shadow-none dark:hover:border-accent/60 sm:p-7">
                  <span
                    className="absolute right-6 top-6 font-display text-sm font-extrabold text-zinc-200 transition-colors group-hover:text-accent/40 dark:text-white/10"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-all duration-300 group-hover:rotate-[-6deg] group-hover:bg-accent group-hover:text-white dark:bg-accent/15">
                    <Icon size={22} />
                  </span>
                  <h3 className="max-w-[85%] font-display text-lg font-bold leading-snug text-zinc-950 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{service.text}</p>
                  <button
                    type="button"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-accent transition-all hover:gap-2.5"
                    aria-label={`Discuss ${service.title} — go to contact`}
                  >
                    Discuss a project <ArrowUpRight size={15} />
                  </button>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
