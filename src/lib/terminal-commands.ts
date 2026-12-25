import { resumeData, type ProjectEntry } from '@/constants/resume-data';
import { location, projectMeta } from '@/constants/site';
import { shownProjects } from '@/lib/projects';
import { isCurrent } from '@/lib/roles';

export type Tone = 'fg' | 'ink' | 'mint' | 'dim' | 'blue' | 'violet' | 'amber' | 'red';

export type Line =
  | { kind: 'text'; text: string; tone?: Tone; bold?: boolean; indent?: boolean }
  | { kind: 'link'; text: string; href: string }
  | { kind: 'actions'; actions: { label: string; command: string }[] };

type Command =
  | 'help'
  | 'about'
  | 'projects'
  | 'project'
  | 'experience'
  | 'research'
  | 'education'
  | 'skills'
  | 'awards'
  | 'contact'
  | 'clear'
  | 'unknown'
  | 'empty';

/**
 * Plain words a visitor might type, mapped to a command. Checked in order, so a word
 * that could mean two things ("work") goes to the first list that has it.
 */
const ALIASES: [Command, string[]][] = [
  ['help', ['help', 'menu', 'commands', '?', 'options']],
  ['clear', ['clear', 'cls', 'reset']],
  ['contact', ['contact', 'email', 'mail', 'hire', 'reach', 'hello', 'hi', 'hey', 'linkedin', 'talk', 'connect']],
  ['experience', ['experience', 'job', 'jobs', 'career', 'resume', 'cv', 'work', 'worked', 'internship', 'intern', 'company', 'companies']],
  ['research', ['research', 'lab', 'labs', 'professor', 'teaching', 'ta', 'assistant']],
  ['education', ['education', 'school', 'degree', 'university', 'college', 'gpa', 'study', 'studied', 'masters', 'bachelors']],
  ['skills', ['skills', 'skill', 'stack', 'tech', 'tools', 'languages', 'know', 'aws', 'cloud']],
  ['awards', ['awards', 'award', 'achievements', 'wins', 'won', 'hackathon', 'hackathons']],
  ['projects', ['projects', 'project', 'portfolio', 'built', 'build', 'made', 'apps', 'ls']],
  ['about', ['about', 'whoami', 'who', 'bio', 'yourself', 'intro', 'introduce']],
];

/** Words offered by Tab completion. */
export const completions = [
  'help',
  'about',
  'projects',
  'experience',
  'research',
  'education',
  'skills',
  'awards',
  'contact',
  'clear',
  ...shownProjects.map((p) => p.name.toLowerCase()),
];

const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '');

export function resolve(raw: string): { command: Command; project?: ProjectEntry } {
  const text = raw.trim().toLowerCase();
  if (!text) return { command: 'empty' };
  const words = text.split(/[^a-z0-9?']+/).filter(Boolean);
  const project = shownProjects.find(
    (p) => text.includes(p.name.toLowerCase()) || words.includes(squash(p.name)),
  );
  if (project) return { command: 'project', project };
  for (const [command, keys] of ALIASES) {
    if (words.some((w) => keys.includes(w))) return { command };
  }
  return { command: 'unknown' };
}

const text = (t: string, tone: Tone = 'fg', extra: { bold?: boolean; indent?: boolean } = {}): Line => ({
  kind: 'text',
  text: t,
  tone,
  ...extra,
});
const head = (t: string, tone: Tone = 'ink') => text(t, tone, { bold: true });
const item = (t: string, tone: Tone = 'fg') => text(t, tone, { indent: true });
const blank = () => text(' ');
const link = (t: string, href: string): Line => ({ kind: 'link', text: t, href });
const actions = (list: [string, string][]): Line => ({
  kind: 'actions',
  actions: list.map(([label, command]) => ({ label, command })),
});

const join = <T,>(groups: T[][], gap: T): T[] => groups.flatMap((g, i) => (i ? [gap, ...g] : g));

export function run(raw: string): Line[] | 'clear' {
  const { command, project } = resolve(raw);
  const { contact } = resumeData;

  switch (command) {
    case 'empty':
      return [];
    case 'clear':
      return 'clear';
    case 'help':
      return [
        head('Things you can ask'),
        ...(
          [
            ['about', 'who I am'],
            ['projects', 'what I have built'],
            ['experience', 'where I have worked'],
            ['research', 'labs and teaching'],
            ['education', 'my degrees'],
            ['skills', 'tools I use'],
            ['awards', 'wins and community work'],
            ['contact', 'how to reach me'],
          ] as const
        ).map(([a, b]) => item(a.padEnd(13) + b)),
        blank(),
        text('Or type a project name, like fokus.', 'dim'),
      ];
    case 'about':
      return [
        head(`${resumeData.name} · ${resumeData.jobTitle} · ${location}`, 'mint'),
        text(resumeData.introduction),
        actions([
          ['See projects', 'projects'],
          ['Experience', 'experience'],
          ['Contact', 'contact'],
        ]),
      ];
    case 'projects':
      return [
        head(`${shownProjects.length} projects · click one to open it`),
        actions(shownProjects.map((p) => [p.name, p.name.toLowerCase()])),
      ];
    case 'project': {
      const p = project!;
      const badge = projectMeta[p.name]?.badge;
      return [
        head(badge ? `${p.name}  [${badge}]` : p.name, 'mint'),
        text(p.technologies.join(' · '), 'blue'),
        ...p.descriptionPoints.map((d) => item(`› ${d}`)),
        ...(p.githubLink ? [link(`code  ${p.githubLink}`, p.githubLink)] : []),
        ...(p.liveLink ? [link(`live  ${p.liveLink}`, p.liveLink)] : []),
      ];
    }
    case 'experience':
      return join(
        resumeData.experience.map((e) => [
          head(`${e.role} · ${e.company}`, isCurrent(e.duration) ? 'mint' : 'ink'),
          text(`${e.duration} · ${e.location}`, 'dim'),
          ...e.achievements.map((a) => item(`› ${a}`)),
          ...(e.skillsUsed?.length ? [text(`stack: ${e.skillsUsed.join(', ')}`, 'blue')] : []),
        ]),
        blank(),
      );
    case 'research':
      return join(
        resumeData.research.map((r) => [
          head(`${r.role} · ${r.lab}`, 'violet'),
          text([r.supervisor && `Supervisor: ${r.supervisor}`, r.duration, r.location].filter(Boolean).join(' · '), 'dim'),
          ...(r.description ? [item(`› ${r.description}`)] : []),
        ]),
        blank(),
      );
    case 'education':
      return join(
        resumeData.education.map((e) => [
          head(e.institution, 'blue'),
          text(e.degree),
          text(`${e.duration}${e.gpa ? ` · ${e.gpa} GPA` : ''}`, 'dim'),
        ]),
        blank(),
      );
    case 'skills':
      return resumeData.skills.map((g) => text(`${g.title.padEnd(24)}${g.skills.map((s) => s.name).join(', ')}`));
    case 'awards':
      return resumeData.achievements.map((a) => item(`★ ${a}`, 'amber'));
    case 'contact':
      return [
        link(`linkedin  ${contact.linkedin.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')}`, contact.linkedin),
        link(`github    ${contact.github.replace(/^https:\/\//, '')}`, contact.github),
        link(`x         ${contact.twitter.replace(/^https:\/\//, '')}`, contact.twitter),
      ];
    case 'unknown':
    default:
      return [
        text("I didn't catch that. Try one of these:", 'red'),
        actions([
          ['About me', 'about'],
          ['Projects', 'projects'],
          ['Experience', 'experience'],
          ['Contact', 'contact'],
        ]),
      ];
  }
}
