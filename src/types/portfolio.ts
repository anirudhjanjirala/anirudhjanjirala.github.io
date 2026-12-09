export type SectionId =
  | 'awakening'
  | 'identity'
  | 'works'
  | 'laboratory'
  | 'process'
  | 'human'
  | 'exit';

export type ProjectCategory = 'All' | 'Full-Stack' | 'AI / ML' | 'Open Source';

export type ProjectVisualTheme = 'acid' | 'void' | 'graphite' | 'ivory' | 'orange';

export interface ProjectWork {
  id: string;
  num: string;
  category: Exclude<ProjectCategory, 'All'>;
  visualTheme: ProjectVisualTheme;
  statusTag: string;
  codename: string;
  tagline: string;
  shortDescription: string;
  problemStatement: string;
  architectureNote: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  githubLabel: string;
}

export interface LabDiscipline {
  id: string;
  num: string;
  category: string;
  essence: string;
  tokens: string[];
  proofNote: string;
  proofUrl?: string;
}

export interface ProcessPhase {
  step: string;
  title: string;
  verb: string;
  description: string;
}

export const SECTION_INDEX: { id: SectionId; num: string; label: string; subtitle: string }[] = [
  { id: 'awakening', num: '01', label: 'AWAKENING', subtitle: 'Organism & Identity' },
  { id: 'identity', num: '02', label: 'IDENTITY', subtitle: 'AI & Systems Foundation' },
  { id: 'works', num: '03', label: 'WORKS', subtitle: 'Repositories & Merged PRs' },
  { id: 'laboratory', num: '04', label: 'LABORATORY', subtitle: 'AI & Engineering Matrix' },
  { id: 'process', num: '05', label: 'PROCESS', subtitle: 'Idea to Deployed Code' },
  { id: 'human', num: '06', label: 'HUMAN', subtitle: 'Portrait & Mindset' },
  { id: 'exit', num: '07', label: 'EXIT / CONTACT', subtitle: 'Direct Gmail & Hire' },
];
