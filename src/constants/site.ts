/**
 * Layout-only settings for the portfolio. All portfolio content (bio, experience, projects,
 * education, skills, achievements, contact) lives in ./resume-data.ts; nothing here restates it.
 */

export type ProjectCategory = 'ai' | 'fullstack' | 'systems';

export const projectFilters: { id: 'all' | ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'systems', label: 'Systems & OSS' },
];

/**
 * Keyed by project name in resume-data. Every project gets the same card; a badge is a small label.
 * `hidden` keeps a project in resume-data but off the site; `last` moves it to the end of the list.
 */
export const projectMeta: Record<
  string,
  { categories: ProjectCategory[]; badge?: string; hidden?: boolean; last?: boolean }
> = {
  Overreach: { categories: ['ai', 'systems'] },
  PinkSlip: { categories: ['ai', 'fullstack'], badge: "SheHacks '26 winner" },
  Fokus: { categories: ['ai', 'fullstack'] },
  'Calendar App': { categories: ['systems'], last: true },
  EduConnect: { categories: ['fullstack'] },
  ExpenseVue: { categories: ['fullstack'] },
  GitTrackr: { categories: ['fullstack'] },
  Embellish: { categories: ['systems'], badge: '★ 38 stars' },
  'Job Alert Bot': { categories: ['ai', 'systems'], hidden: true },
};

export const location = 'Boston, MA';

/**
 * Numbers strip, picked to read at a glance for recruiters and non-technical visitors.
 * Sources: experience dates (Tala Feb–May 2023, Sellergize June 2023–July 2025, Clear Lakes Dental
 * June 2026–present, so "2+" stays true), Siddhi's LinkedIn follower count as she gave it
 * in December 2026 (7.31K; update it here), the two wins in achievements (SheHacks '26, Diversion 2022),
 * and the Northeastern GPA.
 */
export const metrics: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  /** Makes the whole box a link. */
  href?: string;
}[] = [
  { value: 2, suffix: '+', label: 'Years of professional software experience' },
  { value: 7.3, decimals: 1, suffix: 'K', label: 'LinkedIn followers', href: 'https://www.linkedin.com/in/siddhi-bhanushali/' },
  { value: 2, suffix: '×', label: "Hackathon winner: SheHacks '26 and Diversion 2022" },
  { value: 4, decimals: 1, label: 'GPA, MS Computer Science at Northeastern' },
];

/** The quick-question buttons beside the terminal: a plain label and the command it types. */
export const quickQuestions: { label: string; command: string }[] = [
  { label: 'About me', command: 'about' },
  { label: 'Projects', command: 'projects' },
  { label: 'Work history', command: 'experience' },
  { label: 'Research', command: 'research' },
  { label: 'Education', command: 'education' },
  { label: 'Skills', command: 'skills' },
  { label: 'Awards', command: 'awards' },
  { label: 'Contact', command: 'contact' },
];

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];
