import { resumeData } from '@/constants/resume-data';
import { Reveal } from './reveal';

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="mx-auto max-w-page px-5 py-10 sm:px-8">
      <h2 id="skills-title" className="mb-5 text-[34px] font-bold leading-tight text-ink sm:text-[40px]">
        Skills
      </h2>
      <Reveal className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
        {resumeData.skills.map((group) => (
          <div key={group.title} data-reveal className="rounded-2xl border border-term-line bg-term-panel p-5">
            <h3 className="mb-3 font-mono text-[12.5px] font-normal text-mint">{group.title}</h3>
            <ul className="flex flex-wrap gap-1.5">
              {group.skills.map((s) => (
                <li key={s.name} className="rounded-full border border-term-line px-3 py-1 text-sm text-ink">
                  {s.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
