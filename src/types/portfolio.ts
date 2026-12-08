export type SectionId =
  | 'awakening'
  | 'identity'
  | 'works'
  | 'laboratory'
  | 'process'
  | 'human'
  | 'exit';

export interface ProjectWork {
  id: string;
  num: string;
  codename: string;
  tagline: string;
  environmentType: 'celestial' | 'market' | 'acoustic' | 'diagnostic';
  shortDescription: string;
  problem: string;
  approach: string;
  challenges: string;
  honestStatus: string;
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  githubLabel?: string;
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
  { id: 'awakening', num: '01', label: 'The Awakening', subtitle: 'Mass & First Breath' },
  { id: 'identity', num: '02', label: 'The Identity', subtitle: 'Anatomy & Curiosity' },
  { id: 'works', num: '03', label: 'The Works', subtitle: 'Four Living Environments' },
  { id: 'laboratory', num: '04', label: 'The Laboratory', subtitle: 'Capabilities & Proof' },
  { id: 'process', num: '05', label: 'The Process', subtitle: 'Idea to Deployment' },
  { id: 'human', num: '06', label: 'The Human Side', subtitle: 'Unfiltered Perspective' },
  { id: 'exit', num: '07', label: 'The Exit', subtitle: 'Direct Transmission' },
];
