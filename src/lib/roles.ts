/** A role is current when its duration in resume-data ends in "Present". */
export const isCurrent = (duration: string) => /present/i.test(duration);
