import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
}

export default function SectionHeading({ eyebrow, title, accent, description }: SectionHeadingProps) {
  return (
    <Reveal>
      <div className="mb-10 max-w-2xl sm:mb-14">
        <p className="mb-3 flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          {eyebrow}
        </p>
        <h2 className="font-display text-3xl font-extrabold tracking-tightest2 text-zinc-950 dark:text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
          {title} {accent && <span className="text-accent">{accent}</span>}
        </h2>
        {description && <p className="mt-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">{description}</p>}
      </div>
    </Reveal>
  );
}
