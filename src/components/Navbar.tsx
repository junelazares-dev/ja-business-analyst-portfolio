import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import { navItems, profile, type NavId } from '../data/content';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [active, setActive] = useState<NavId>('home');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as NavId);
        }
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const goTo = (id: NavId) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        className="h-[2px] origin-left bg-accent"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'border-b border-zinc-200/80 bg-white/85 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)] backdrop-blur-xl dark:border-white/10 dark:bg-ink/85'
            : 'bg-transparent'
        }`}
      >
        <nav
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8"
          aria-label="Main navigation"
        >
          <button
            type="button"
            onClick={() => goTo('home')}
            className="group flex items-center gap-3"
            aria-label="Junel Azares — back to top"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent font-display text-sm font-extrabold tracking-wide text-white shadow-pop transition-transform duration-300 group-hover:-rotate-6">
              {profile.initials}
            </span>
            <span className="font-display text-sm font-extrabold uppercase tracking-[0.18em] text-zinc-950 dark:text-white">
              Junel<span className="text-accent">.</span>Azares
            </span>
          </button>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(item.id)}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active === item.id
                    ? 'text-zinc-950 dark:text-white'
                    : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white'
                }`}
                aria-current={active === item.id ? 'true' : undefined}
              >
                {active === item.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-zinc-950/[0.06] dark:bg-white/10"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{item.label}</span>
                {active === item.id && (
                  <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-accent" aria-hidden="true" />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white/70 text-zinc-700 transition-all hover:border-accent hover:text-accent dark:border-white/15 dark:bg-white/5 dark:text-zinc-300 dark:hover:border-accent dark:hover:text-accent-bright"
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 60, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.25 }}
                  className="flex"
                >
                  {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
                </motion.span>
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={() => goTo('contact')}
              className="hidden items-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-accent sm:flex dark:bg-white dark:text-zinc-950 dark:hover:bg-accent dark:hover:text-white"
            >
              Let&apos;s Connect
              <ArrowUpRight size={16} />
            </button>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white/70 text-zinc-800 dark:border-white/15 dark:bg-white/5 dark:text-zinc-200 lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="border-b border-zinc-200 bg-white/95 backdrop-blur-xl dark:border-white/10 dark:bg-ink/95 lg:hidden"
          >
            <div className="space-y-1 px-5 py-4">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  onClick={() => goTo(item.id)}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left font-display text-base font-bold ${
                    active === item.id
                      ? 'bg-accent/10 text-accent'
                      : 'text-zinc-800 hover:bg-zinc-100 dark:text-zinc-100 dark:hover:bg-white/5'
                  }`}
                  aria-current={active === item.id ? 'true' : undefined}
                >
                  {item.label}
                  <ArrowUpRight size={16} className="opacity-50" />
                </motion.button>
              ))}
              <button
                type="button"
                onClick={() => goTo('contact')}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3.5 font-display text-base font-bold text-white"
              >
                Let&apos;s Connect <ArrowUpRight size={17} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
