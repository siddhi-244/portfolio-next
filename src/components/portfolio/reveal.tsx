'use client';

import { useRef, type ElementType, type ReactNode } from 'react';
import { FULL_MOTION, gsap, useGSAP } from '@/lib/gsap';

/**
 * Slides its [data-reveal] children up as they scroll into view (GSAP ScrollTrigger).
 * Content is fully visible in the server HTML; the animation only runs after hydration,
 * and not at all when the visitor has asked for reduced motion.
 */
export function Reveal({
  as: Tag = 'div',
  className,
  children,
  ...rest
}: { as?: ElementType; className?: string; children: ReactNode } & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(FULL_MOTION, () => {
        const items = gsap.utils.toArray<HTMLElement>('[data-reveal]', ref.current);
        items.forEach((el) => {
          gsap.from(el, {
            y: 28,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
