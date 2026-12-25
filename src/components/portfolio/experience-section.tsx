'use client';

import * as Tabs from '@radix-ui/react-tabs';
import { useRef, useState } from 'react';
import { resumeData } from '@/constants/resume-data';
import { FULL_MOTION, gsap, useGSAP } from '@/lib/gsap';
import { isCurrent } from '@/lib/roles';
import { Reveal } from './reveal';

type Role = { key: string; title: string; org: string; when: string; sub: string; points: string[]; stack?: string[] };

const jobs: Role[] = resumeData.experience.map((e) => ({
  key: e.company,
  title: e.role,
  org: e.company,
  when: e.duration,
  sub: e.location,
  points: e.achievements,
  stack: e.skillsUsed,
}));

const research: Role[] = resumeData.research.map((r) => ({
  key: r.lab + r.role,
  title: r.role,
  org: r.lab,
  when: r.duration,
  sub: [r.supervisor && `Supervisor: ${r.supervisor}`, r.location].filter(Boolean).join(' · '),
  points: r.description ? [r.description] : [],
}));

function RoleCard({ role, current }: { role: Role; current: boolean }) {
  return (
    <article data-role className="flex gap-4 rounded-2xl border border-term-line bg-term-panel p-5 sm:p-6">
      <span
        aria-hidden
        className={`mt-2 h-3 w-3 flex-none rounded-full ${current ? 'bg-mint shadow-[0_0_0_4px_rgba(94,234,212,0.15)]' : 'bg-[#3B4B48]'}`}
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
          <h3 className="text-xl font-bold leading-snug text-ink">{role.title}</h3>
          <span className="font-mono text-[12.5px] text-dim">{role.when}</span>
        </div>
        <p className="mt-0.5 font-semibold text-mint">{role.org}</p>
        <p className="text-sm text-dim">{role.sub}</p>
        {role.points.length > 0 && (
          <ul className="mt-3 flex list-disc flex-col gap-2 pl-5 text-soft marker:text-dim">
            {role.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        )}
        {role.stack && role.stack.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tools used">
            {role.stack.map((s) => (
              <li key={s} className="rounded bg-term-hover px-2 py-0.5 font-mono text-xs text-mint-soft">
                {s}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export function ExperienceSection() {
  const [tab, setTab] = useState('jobs');
  const listRef = useRef<HTMLDivElement>(null);
  const switched = useRef(false);

  // GSAP: the role cards slide in each time the tab changes.
  useGSAP(
    () => {
      if (!switched.current) return;
      const mm = gsap.matchMedia();
      mm.add(FULL_MOTION, () => {
        gsap.from(gsap.utils.toArray<HTMLElement>('[data-state="active"] [data-role]', listRef.current), {
          x: -18,
          opacity: 0,
          duration: 0.45,
          stagger: 0.07,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      });
      return () => mm.revert();
    },
    { dependencies: [tab], scope: listRef },
  );

  const tabClass =
    'min-h-11 rounded-full px-5 text-sm font-semibold text-fg transition-colors data-[state=active]:bg-mint data-[state=active]:text-mint-ink hover:text-mint data-[state=active]:hover:text-mint-ink';

  return (
    <section id="experience" aria-labelledby="experience-title" className="mx-auto max-w-page px-5 py-10 sm:px-8">
      <div className="flex flex-wrap items-start gap-5">
        <div ref={listRef} className="min-w-0 flex-[999_1_620px]">
          <Tabs.Root
            value={tab}
            onValueChange={(v) => {
              switched.current = true;
              setTab(v);
            }}
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h2 id="experience-title" className="text-[34px] font-bold leading-tight text-ink sm:text-[40px]">
                Experience
              </h2>
              <Tabs.List aria-label="Experience type" className="flex gap-1.5 rounded-full border border-term-line p-1">
                <Tabs.Trigger value="jobs" className={tabClass}>
                  Jobs
                </Tabs.Trigger>
                <Tabs.Trigger value="research" className={tabClass}>
                  Research & teaching
                </Tabs.Trigger>
              </Tabs.List>
            </div>
            <Tabs.Content value="jobs" className="flex flex-col gap-3 focus-visible:outline-none">
              {jobs.map((r) => (
                <RoleCard key={r.key} role={r} current={isCurrent(r.when)} />
              ))}
            </Tabs.Content>
            <Tabs.Content value="research" className="flex flex-col gap-3 focus-visible:outline-none">
              {research.map((r) => (
                <RoleCard key={r.key} role={r} current={isCurrent(r.when)} />
              ))}
            </Tabs.Content>
          </Tabs.Root>
        </div>

        <Reveal as="aside" aria-label="Education and awards" className="flex min-w-0 flex-[1_1_320px] flex-col gap-3 lg:pt-[68px]">
          <h2 className="sr-only">Education</h2>
          {resumeData.education.map((e) => (
            <div key={e.institution} data-reveal className="rounded-2xl border border-term-line bg-term-panel p-5">
              <p className="font-mono text-[12.5px] text-signal-blue">{e.duration}</p>
              <h3 className="mt-1 text-lg font-bold text-ink">{e.institution}</h3>
              <p className="mt-0.5 text-[14.5px] text-soft">{e.degree}</p>
              {e.gpa && <p className="mt-2 font-mono text-[12.5px] text-mint">{e.gpa} GPA</p>}
            </div>
          ))}
          <div data-reveal className="rounded-2xl border border-term-line bg-term-panel p-5">
            <h2 className="mb-3 text-lg font-bold text-ink">Awards & community</h2>
            <ul className="flex flex-col gap-2 text-sm text-soft">
              {resumeData.achievements.map((a) => (
                <li key={a} className="flex gap-2.5">
                  <span aria-hidden className="text-signal-amber">
                    ★
                  </span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
