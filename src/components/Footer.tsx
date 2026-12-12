import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { navItems, profile, socials } from '../data/content';

export default function Footer() {
  const year = new Date().getFullYear();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <>
      <footer className="border-t border-zinc-200 bg-white dark:border-white/10 dark:bg-coal" aria-label="Site footer">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
            <div>
              <button type="button" onClick={() => goTo('home')} className="flex items-center gap-3" aria-label="Back to top">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent font-display text-sm font-extrabold text-white shadow-pop">
                  {profile.initials}
                </span>
                <span className="font-display text-base font-extrabold uppercase tracking-[0.18em] text-zinc-950 dark:text-white">
                  Junel<span className="text-accent">.</span>Azares
                </span>
              </button>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                {profile.title} · BS Computer Science student bridging business goals and technology.
              </p>
              <div className="mt-5 flex gap-2.5">
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white dark:border-white/15 dark:text-zinc-300"
                  aria-label="GitHub (opens in new tab)"
                >
                  <Github size={17} />
                </a>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white dark:border-white/15 dark:text-zinc-300"
                  aria-label="LinkedIn (opens in new tab)"
                >
                  <Linkedin size={17} />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-zinc-600 transition-all hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-white dark:border-white/15 dark:text-zinc-300"
                  aria-label={`Email ${profile.email}`}
                >
                  <Mail size={17} />
                </a>
              </div>
            </div>

            <nav aria-label="Footer navigation">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">Navigate</p>
              <ul className="grid grid-cols-2 gap-x-10 gap-y-2.5">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => goTo(item.id)}
                      className="text-sm font-medium text-zinc-600 transition-colors hover:text-accent dark:text-zinc-300"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => goTo('services')}
                    className="text-sm font-medium text-zinc-600 transition-colors hover:text-accent dark:text-zinc-300"
                  >
                    Services
                  </button>
                </li>
              </ul>
            </nav>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-zinc-200 pt-6 text-sm text-zinc-400 dark:border-white/10 dark:text-zinc-500 sm:flex-row sm:items-center">
            <p>
              © {year} {profile.name}. All rights reserved.
            </p>
            <p>
              Designed &amp; built with React, TypeScript &amp; Tailwind CSS · {profile.location}
            </p>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 16, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.85 }}
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-6 right-6 z-[70] flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white shadow-pop transition-all hover:-translate-y-1 hover:bg-accent-deep"
            aria-label="Back to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
