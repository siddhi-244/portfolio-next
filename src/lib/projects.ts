import { resumeData } from '@/constants/resume-data';
import { projectMeta } from '@/constants/site';

/** The projects the site shows, in display order: resume-data order, minus hidden ones, `last` ones at the end. */
const visible = resumeData.projects.filter((p) => !projectMeta[p.name]?.hidden);
export const shownProjects = [
  ...visible.filter((p) => !projectMeta[p.name]?.last),
  ...visible.filter((p) => projectMeta[p.name]?.last),
];
