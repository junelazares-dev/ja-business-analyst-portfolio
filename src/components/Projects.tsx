import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import ProjectVisual from './ProjectVisual';
import ProjectModal from './ProjectModal';
import { projects, type Project } from '../data/content';

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="scroll-mt-24 py-20 lg:py-28" aria-label="Projects portfolio">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects that solve"
          accent="real problems."
          description="Systems analysis and data projects built around one idea: understand the problem first, then design the right solution. Select any project for full details."
        />

        <div className="grid gap-4 sm:gap-5 md:grid-cols-6">
          {projects.map((project, i) => (
            <Reveal key={project.id} delay={0.07 * (i % 3)} className={project.span}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:shadow-pop dark:border-white/10 dark:bg-coal dark:shadow-none dark:hover:border-accent/60">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="block w-full text-left"
                  aria-label={`View details for ${project.title}`}
                >
                  <div className="border-b border-zinc-100 bg-zinc-50 p-5 transition-colors group-hover:bg-accent/[0.04] dark:border-white/5 dark:bg-white/[0.02] dark:group-hover:bg-accent/10 sm:p-6">
                    <ProjectVisual visual={project.visual} />
                  </div>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-xl font-bold leading-snug text-zinc-950 transition-colors group-hover:text-accent dark:text-white">
                        {project.title}
                      </h3>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-400 transition-all duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-white dark:border-white/15">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {project.short}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-zinc-100 px-2.5 py-1 text-[11px] font-semibold text-zinc-600 transition-colors group-hover:bg-accent/10 group-hover:text-accent dark:bg-white/10 dark:text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 font-display text-sm font-bold text-accent">
                      View Details
                      <span className="h-px w-6 bg-accent transition-all duration-300 group-hover:w-10" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
