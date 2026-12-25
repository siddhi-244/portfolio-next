import { resumeData } from '@/constants/resume-data';
import { Reveal } from './reveal';

export function ContactSection() {
  const { linkedin, github, twitter } = resumeData.contact;

  const socials = [
    { label: 'LinkedIn', href: linkedin },
    { label: 'GitHub', href: github },
    { label: 'X', href: twitter },
  ];

  return (
    <>
      <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-page px-5 pb-14 pt-10 sm:px-8">
        <Reveal>
          <div
            data-reveal
            className="flex flex-wrap items-end justify-between gap-7 rounded-[18px] border border-mint-strong bg-term-panel bg-[radial-gradient(600px_300px_at_0%_0%,rgba(94,234,212,0.14),transparent_70%)] p-7 sm:p-11"
          >
            <div className="min-w-0 flex-[1_1_480px]">
              <h2 id="contact-title" className="font-mono text-[40px] font-bold leading-none tracking-[-0.05em] text-ink sm:text-[64px]">
                ./get-in-touch
                <span aria-hidden className="ml-1 inline-block h-[0.8em] w-[0.5em] animate-blink bg-mint align-[-0.06em]" />
              </h2>
              <p className="mt-4 max-w-[560px] text-lg text-soft">
                I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of something
                amazing. Feel free to reach out!
              </p>
            </div>
            <div className="flex min-w-0 flex-[0_1_440px] flex-wrap gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 flex-1 items-center justify-center rounded-lg border border-term-line px-4 font-semibold text-fg transition-colors hover:border-mint-strong hover:text-mint"
                >
                  {s.label} ↗
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
      <footer className="mx-auto flex max-w-page flex-wrap justify-between gap-3 border-t border-term-line px-5 pb-9 pt-5 font-mono text-[12.5px] text-dim sm:px-8">
        <span>
          © {new Date().getFullYear()} {resumeData.name}
        </span>
        <a href="#about" className="hover:text-mint">
          Back to top ↑
        </a>
      </footer>
    </>
  );
}
