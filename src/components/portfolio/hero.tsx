import Image from 'next/image';
import { resumeData } from '@/constants/resume-data';
import { location } from '@/constants/site';
import { isCurrent } from '@/lib/roles';

export function Hero() {
  const [first, ...rest] = resumeData.name.toLowerCase().split(' ');
  const currentJob = resumeData.experience.find((e) => isCurrent(e.duration));
  const lastJob = resumeData.experience[0];
  const currentResearch = resumeData.research.find((r) => isCurrent(r.duration));
  const school = resumeData.education[0];

  // Built from the dates in resume-data, so the card stays right when a role ends.
  const facts = [
    currentJob && { k: 'now', v: `${currentJob.role}, ${currentJob.company}` },
    currentResearch && { k: 'research', v: `${currentResearch.role}, ${currentResearch.lab.split(' – ').pop()}` },
    { k: 'study', v: `MS Computer Science, ${school.institution} · ${school.gpa} GPA` },
    !currentJob && lastJob && { k: 'previously', v: `${lastJob.role}, ${lastJob.company}` },
  ].filter((f): f is { k: string; v: string } => Boolean(f));

  return (
    <section id="about" aria-labelledby="hero-title" className="mx-auto max-w-page px-5 pb-8 pt-10 sm:px-8 lg:pt-14">
      <div className="flex flex-wrap items-center gap-10">
        <div className="min-w-0 flex-[999_1_600px] animate-rise-in">
          <p className="mb-4 font-mono text-sm text-dim">
            {'// '}
            {resumeData.jobTitle} · {location}
          </p>
          <h1
            id="hero-title"
            className="font-mono text-[52px] font-extrabold leading-[0.92] tracking-[-0.05em] text-ink sm:text-[76px] lg:text-[96px]"
          >
            {first}
            <br />
            <span className="text-mint">{rest.join(' ')}</span>
            <span aria-hidden className="ml-1 inline-block h-[0.82em] w-[0.5em] animate-blink bg-mint align-[-0.06em]" />
          </h1>
          <p className="mt-6 max-w-[720px] text-pretty text-lg leading-relaxed text-soft sm:text-xl">
            {resumeData.introduction}
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a
              href="#projects"
              className="inline-flex min-h-12 items-center rounded-lg bg-mint px-5 font-semibold text-mint-ink transition-colors hover:bg-mint-soft"
            >
              See my projects
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center rounded-lg border border-mint-strong px-5 font-semibold text-mint transition-colors hover:bg-term-hover"
            >
              Get in touch
            </a>
            <a
              href="#ask"
              className="inline-flex min-h-12 items-center gap-2 rounded-lg px-5 font-semibold text-fg transition-colors hover:text-mint"
            >
              Try the terminal <span aria-hidden>↓</span>
            </a>
          </div>
        </div>

        <aside
          aria-label="Profile"
          className="min-w-0 flex-[1_1_340px] animate-rise-in rounded-2xl border border-term-line bg-term-panel p-5 [animation-delay:120ms]"
        >
          <div className="flex items-center gap-4">
            <Image
              src={resumeData.profilePicture}
              alt={resumeData.name}
              width={96}
              height={96}
              priority
              className="h-24 w-24 rounded-xl border border-term-line object-cover"
            />
            <div>
              <p className="text-lg font-bold text-ink">{resumeData.name}</p>
              <p className="text-soft">{resumeData.jobTitle}</p>
              <p className="font-mono text-[13px] text-dim">{location}</p>
            </div>
          </div>
          <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-[14.5px]">
            {facts.map((f) => (
              <div key={f.k} className="contents">
                <dt className="pt-0.5 font-mono text-[13px] font-bold text-mint">{f.k}</dt>
                <dd className="text-fg">{f.v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
