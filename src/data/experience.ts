import type { ExperienceItem } from "@/types";

/**
 * Add details as they become available (organization, dates, responsibilities,
 * contributions, achievements, technologies). Empty fields are simply not shown.
 */
export const experience: ExperienceItem[] = [
  {
    role: "AI/ML Trainee",
    organization: null,
    startDate: null,
    endDate: null,
    current: true,
    summary: null,
    responsibilities: [],
    contributions: [],
    achievements: [],
    technologies: [],
  },
];

export function formatPeriod(item: ExperienceItem): string | null {
  const end = item.endDate ?? (item.current ? "Present" : null);
  if (item.startDate && end) return `${item.startDate} – ${end}`;
  if (item.startDate) return item.startDate;
  return item.current ? "Present" : null;
}
