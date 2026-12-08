export type SectionId =
  | 'awakening'
  | 'identity'
  | 'works'
  | 'laboratory'
  | 'process'
  | 'human'
  | 'exit';

export type ProjectCategory = 'All' | 'Full-Stack' | 'AI / ML' | 'Open Source';

export interface ProjectWork {
  id: string;
  num: string;
  category: Exclude<ProjectCategory, 'All'>;
  statusTag: string;
  codename: string;
  tagline: string;
  shortDescription: string;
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

export const SECTION_INDEX: { id: SectionId; num: string; label: string }[] = [
  { id: 'awakening', num: '01', label: 'Overview' },
  { id: 'identity', num: '02', label: 'Identity' },
  { id: 'works', num: '03', label: 'Works & PRs' },
  { id: 'laboratory', num: '04', label: 'Skills' },
  { id: 'process', num: '05', label: 'Process' },
  { id: 'human', num: '06', label: 'About' },
  { id: 'exit', num: '07', label: 'Contact' },
];
