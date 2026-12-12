import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Compass, Crosshair, ListChecks, Rocket, UserRound, Wrench, X, AlertCircle, KeyRound } from 'lucide-react';
import ProjectVisual from './ProjectVisual';
import { PLACEHOLDER, type Project } from '../data/content';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

function Section({ icon: Icon, title, items }: { icon: typeof Compass; title: string; items: string[] }) {
  return (
    <section>
      <h4 className="mb-3 flex items-center gap-2.5 font-display text-base font-bold text-zinc-950 dark:text-white">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent dark:bg-accent/15">
          <Icon size={16} />
        </span>
        {title}
      </h4>
      <ul className="space-y-2 pl-[2.65rem]">
        {items.map((item) =>
          item === PLACEHOLDER ? (
            <li
              key={item}
              className="flex items-start gap-2 rounded-lg border border-dashed border-amber-400/60 bg-amber-50 px-3 py-2 text-[13px] italic text-amber-700 dark:bg-amber-500/10 dark:text-amber-300"
            >
              <AlertCircle size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
              {item}
            </li>
          ) : (
            <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              {item}
            </li>
          ),
        )}
      </ul>
    </section>
  );
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-end justify-center bg-zinc-950/60 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} project details`}
        >
          <motion.div
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-[1.75rem] bg-white shadow-2xl dark:bg-coal sm:rounded-[1.75rem]"
          >
            <div className="sticky top-0 z-10 border-b border-zinc-200 bg-white/90 px-6 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-coal/90 sm:px-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">Project Detail</p>
                  <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-zinc-950 dark:text-white">
                    {project.title}
                  </h3>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-all hover:border-red-400 hover:bg-red-50 hover:text-red-500 dark:border-white/15 dark:text-zinc-300 dark:hover:bg-red-500/10"
                  aria-label="Close project details"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="space-y-8 px-6 py-7 sm:px-8">
              <div className="group rounded-2xl border border-zinc-200 bg-zinc-50 p-5 dark:border-white/10 dark:bg-white/[0.03]">
                <ProjectVisual visual={project.visual} />
              </div>

              <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-200">{project.short}</p>

              <Section icon={Crosshair} title="Problem Statement" items={project.problem} />
              <Section icon={ListChecks} title="Objectives" items={project.objectives} />
              <Section icon={Rocket} title="Proposed Solution" items={project.solution} />
              <Section icon={KeyRound} title="Key Features" items={project.features} />
              <Section icon={Wrench} title="Tools & Technologies" items={project.tools} />
              <Section icon={UserRound} title="My Role & Contributions" items={project.role} />

              <div className="flex flex-wrap gap-2 border-t border-zinc-200 pt-6 dark:border-white/10">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-accent/10 px-3 py-1.5 text-xs font-semibold text-accent dark:bg-accent/15 dark:text-accent-bright"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
