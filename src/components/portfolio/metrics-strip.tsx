'use client';

import { useRef } from 'react';
import { metrics } from '@/constants/site';
import { FULL_MOTION, gsap, useGSAP } from '@/lib/gsap';

function format(value: number, decimals = 0) {
  return value.toFixed(decimals);
}

/** Counts each number up from zero with GSAP the first time the strip scrolls into view. */
export function MetricsStrip() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(FULL_MOTION, () => {
        const nodes = gsap.utils.toArray<HTMLElement>('[data-count]', ref.current);
        nodes.forEach((node, i) => {
          const { value, decimals } = metrics[i];
          const counter = { v: 0 };
          gsap.to(counter, {
            v: value,
            duration: 1.4,
            ease: 'power2.out',
            scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
            onUpdate: () => {
              node.textContent = format(counter.v, decimals);
            },
          });
          node.textContent = format(0, decimals);
        });
        return () => nodes.forEach((node, i) => (node.textContent = format(metrics[i].value, metrics[i].decimals)));
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <section ref={ref} aria-label="Highlights" className="mx-auto max-w-page px-5 pb-10 sm:px-8">
      <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => {
          const body = (
            <>
              <p className="font-mono text-[40px] font-extrabold leading-tight tracking-[-0.04em] text-ink">
                <span data-count>{format(m.value, m.decimals)}</span>
                {m.suffix}
              </p>
              <p className="mt-1.5 text-[14.5px] text-soft">
                {m.label}
                {m.href && <span aria-hidden className="ml-1 text-mint">↗</span>}
              </p>
            </>
          );
          return (
            <li key={m.label} className="flex">
              {m.href ? (
                <a
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-xl border border-term-line bg-term-panel px-5 py-5 transition-colors hover:border-mint-strong"
                >
                  {body}
                </a>
              ) : (
                <div className="flex-1 rounded-xl border border-term-line bg-term-panel px-5 py-5">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
