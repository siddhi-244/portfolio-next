'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { ProjectEntry } from '@/constants/resume-data';
import { projectFilters, projectMeta, type ProjectCategory } from '@/constants/site';
import { useReducedMotion } from '@/hooks/use-reduced-motion';
import { FULL_MOTION, REDUCED_MOTION, gsap, useGSAP } from '@/lib/gsap';
import { shownProjects } from '@/lib/projects';

type Filter = 'all' | ProjectCategory;
type TiltNode = HTMLElement & { vanillaTilt?: { destroy: () => void } };

const projects = shownProjects;
const inFilter = (p: ProjectEntry, f: Filter) => f === 'all' || (projectMeta[p.name]?.categories ?? []).includes(f);

function ExternalLink({ href, children, className }: { href: string; children: React.ReactNode; className: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>('all');
  const [open, setOpen] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const firstRun = useRef(true);

  const shown = useMemo(() => projects.map((p, i) => ({ p, i })).filter(({ p }) => inFilter(p, filter)), [filter]);

  // GSAP: cards fan in one after another, on first scroll into view and again on every filter change.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(FULL_MOTION, () => {
        const cards = gsap.utils.toArray<HTMLElement>('[data-card-wrap]', gridRef.current);
        const from = { y: 36, opacity: 0, scale: 0.94 };
        const to = { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.07, ease: 'power3.out', clearProps: 'transform,opacity' };
        if (firstRun.current) {
          firstRun.current = false;
          gsap.fromTo(cards, from, { ...to, scrollTrigger: { trigger: gridRef.current, start: 'top 85%', once: true } });
        } else {
          gsap.fromTo(cards, from, to);
        }
      });
      return () => mm.revert();
    },
    { dependencies: [filter], scope: gridRef },
  );

  // vanilla-tilt: 3D tilt and glare on hover. Off for reduced motion and touch screens.
  // Cards a filter hides are simply dropped (destroying a card mid-hover races the library's
  // own timers); every instance is destroyed when the section unmounts or motion is reduced.
  const tilted = useRef(new Set<TiltNode>());
  useEffect(() => {
    const motionOK = !reduced && !window.matchMedia(REDUCED_MOTION).matches;
    if (!motionOK || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let cancelled = false;
    import('vanilla-tilt').then(({ default: VanillaTilt }) => {
      if (cancelled || !gridRef.current) return;
      tilted.current.forEach((n) => !n.isConnected && tilted.current.delete(n));
      const fresh = Array.from(gridRef.current.querySelectorAll<TiltNode>('[data-tilt-card]')).filter((n) => !n.vanillaTilt);
      if (!fresh.length) return;
      VanillaTilt.init(fresh, { max: 7, speed: 500, scale: 1.02, glare: true, 'max-glare': 0.14, 'glare-prerender': true, gyroscope: false });
      fresh.forEach((n) => tilted.current.add(n));
    });
    return () => {
      cancelled = true;
    };
  }, [filter, reduced]);

  useEffect(() => {
    const all = tilted.current;
    const destroyAll = () => {
      all.forEach((n) => n.vanillaTilt?.destroy());
      all.clear();
    };
    if (reduced) destroyAll();
    return destroyAll;
  }, [reduced]);

  // Radix only returns focus to its own Trigger; the cards open the dialog from their own buttons.
  const opener = useRef<HTMLElement | null>(null);

  const current = open === null ? null : projects[open];
  const step = (d: number) => setOpen((o) => (o === null ? o : (o + d + projects.length) % projects.length));

  return (
    <section id="projects" aria-labelledby="projects-title" className="mx-auto max-w-page px-5 py-10 sm:px-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="projects-title" className="text-[34px] font-bold leading-tight text-ink sm:text-[40px]">
            Projects
          </h2>
          <p className="mt-1.5 text-soft" aria-live="polite">
            {shown.length} of {projects.length} shown. Open any card for the full story.
          </p>
        </div>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {projectFilters.map((f) => {
            const on = f.id === filter;
            const count = projects.filter((p) => inFilter(p, f.id)).length;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => setFilter(f.id)}
                className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition-colors ${
                  on ? 'border-mint bg-mint text-mint-ink' : 'border-term-line text-fg hover:border-mint-strong hover:text-mint'
                }`}
              >
                {f.label} · {count}
              </button>
            );
          })}
        </div>
      </div>

      <div ref={gridRef} className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {shown.map(({ p, i }) => {
          const badge = projectMeta[p.name]?.badge;
          return (
            <div key={p.name} data-card-wrap className="flex">
              <article
                data-tilt-card
                className="tilt-card relative flex min-w-0 flex-1 flex-col gap-3 overflow-hidden rounded-2xl border border-term-line bg-gradient-to-b from-[#0D1414] to-term-panel p-5 sm:p-6"
              >
                {/* vanilla-tilt fills this with its glare ("glare-prerender"), so re-inits never stack layers. */}
                <div aria-hidden className="js-tilt-glare pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
                  <div className="js-tilt-glare-inner absolute left-1/2 top-1/2" />
                </div>
                <div className="flex items-start justify-between gap-2.5">
                  <h3 className="text-2xl font-bold leading-tight text-ink">{p.name}</h3>
                  {badge && (
                    <span className="flex-none rounded-full border border-mint-strong px-2 py-0.5 font-mono text-[11.5px] text-mint">
                      {badge}
                    </span>
                  )}
                </div>
                <p className="line-clamp-4 text-[15px] text-soft">{p.descriptionPoints[0]}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5" aria-label="Built with">
                  {p.technologies.slice(0, 4).map((t) => (
                    <li key={t} className="rounded bg-term-hover px-2 py-0.5 font-mono text-xs text-mint-soft">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="relative flex flex-wrap items-center gap-2 border-t border-term-line pt-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      opener.current = e.currentTarget;
                      setOpen(i);
                    }}
                    className="inline-flex min-h-10 items-center rounded-lg bg-mint px-3.5 text-sm font-semibold text-mint-ink transition-colors hover:bg-mint-soft"
                  >
                    Read more<span className="sr-only"> about {p.name}</span>
                  </button>
                  {p.githubLink && (
                    <ExternalLink href={p.githubLink} className="inline-flex min-h-10 items-center rounded-lg px-3 text-sm text-fg hover:text-mint">
                      Code ↗<span className="sr-only"> for {p.name}</span>
                    </ExternalLink>
                  )}
                  {p.liveLink && (
                    <ExternalLink href={p.liveLink} className="inline-flex min-h-10 items-center rounded-lg px-3 text-sm text-mint hover:underline">
                      Live site ↗<span className="sr-only"> for {p.name}</span>
                    </ExternalLink>
                  )}
                </div>
              </article>
            </div>
          );
        })}
      </div>

      <Dialog.Root open={current !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-40 bg-[rgba(2,6,6,0.72)] backdrop-blur-[2px] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
          {current && (
            <Dialog.Content
              onCloseAutoFocus={(e) => {
                e.preventDefault();
                opener.current?.focus();
              }}
              className="fixed left-1/2 top-1/2 z-50 max-h-[calc(100dvh-32px)] w-[min(720px,calc(100%-24px))] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-mint-strong bg-term-panel p-6 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[12.5px] text-dim">
                    project {open! + 1} of {projects.length}
                  </p>
                  <Dialog.Title className="mt-1 text-3xl font-bold leading-tight text-ink sm:text-4xl">{current.name}</Dialog.Title>
                  {projectMeta[current.name]?.badge && (
                    <p className="mt-2 font-mono text-[12.5px] text-mint">{projectMeta[current.name]?.badge}</p>
                  )}
                </div>
                <Dialog.Close
                  aria-label="Close project details"
                  className="flex h-11 w-11 flex-none items-center justify-center rounded-lg border border-term-line text-xl text-ink transition-colors hover:border-mint-strong"
                >
                  ×
                </Dialog.Close>
              </div>
              <Dialog.Description className="sr-only">Details, technologies and links for {current.name}.</Dialog.Description>
              <ul className="mt-5 flex list-disc flex-col gap-3 pl-5 text-fg marker:text-mint">
                {current.descriptionPoints.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Built with">
                {current.technologies.map((t) => (
                  <li key={t} className="rounded bg-term-hover px-2 py-0.5 font-mono text-xs text-mint-soft">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-term-line pt-5">
                {current.githubLink && (
                  <ExternalLink href={current.githubLink} className="inline-flex min-h-12 items-center rounded-lg bg-mint px-5 font-semibold text-mint-ink hover:bg-mint-soft">
                    View the code ↗
                  </ExternalLink>
                )}
                {current.liveLink && (
                  <ExternalLink href={current.liveLink} className="inline-flex min-h-12 items-center rounded-lg border border-mint-strong px-5 font-semibold text-mint hover:bg-term-hover">
                    Visit live site ↗
                  </ExternalLink>
                )}
                <div className="ml-auto flex gap-2">
                  <button type="button" onClick={() => step(-1)} className="inline-flex min-h-12 items-center rounded-lg border border-term-line px-4 text-fg hover:border-mint-strong">
                    ← Previous
                  </button>
                  <button type="button" onClick={() => step(1)} className="inline-flex min-h-12 items-center rounded-lg border border-term-line px-4 text-fg hover:border-mint-strong">
                    Next →
                  </button>
                </div>
              </div>
            </Dialog.Content>
          )}
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
