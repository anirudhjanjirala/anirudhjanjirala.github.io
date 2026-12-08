export type ExperienceAct = 'gate' | 'intro' | 'mind' | 'story';

export type BustRenderMode = 'light' | 'vector' | 'hybrid';

export type MindNodeId =
  | 'portrait'
  | 'systems'
  | 'ai'
  | 'process'
  | 'contact';

export interface MindNodeMeta {
  id: MindNodeId;
  label: string;
  sublabel: string;
  position: [number, number, number];
  /** Where the camera rests when focused on this node (desktop keeps node cleanly left) */
  focusCameraPos: [number, number, number];
  focusLookAt: [number, number, number];
}

export interface ProjectedNode {
  id: MindNodeId | 'center' | 'you';
  label: string;
  x: number;
  y: number;
  visible: boolean;
}

export const MIND_NODES: MindNodeMeta[] = [
  {
    id: 'portrait',
    label: 'Anirudh · 360° 3D',
    sublabel: 'Full-Body Vector & Light Model',
    position: [0.0, 0.25, 0.45],
    focusCameraPos: [0.95, 0.04, 3.85],
    focusLookAt: [0.68, -0.04, 0.0],
  },
  {
    id: 'systems',
    label: 'Websites & Systems',
    sublabel: 'Agam · Market & SQL',
    position: [-2.65, 1.05, -0.7],
    focusCameraPos: [-1.15, 0.95, 2.2],
    focusLookAt: [-1.65, 0.85, -0.7],
  },
  {
    id: 'ai',
    label: 'AI & Open Source',
    sublabel: 'OpenVINO · Keras · Red Hat',
    position: [2.55, 1.15, -0.6],
    focusCameraPos: [3.65, 1.0, 2.3],
    focusLookAt: [3.15, 0.95, -0.6],
  },
  {
    id: 'process',
    label: 'How I Build',
    sublabel: 'Day 1 → Production',
    position: [2.35, -1.05, -0.45],
    focusCameraPos: [3.4, -0.95, 2.45],
    focusLookAt: [2.95, -0.95, -0.45],
  },
  {
    id: 'contact',
    label: 'Direct Mail',
    sublabel: 'anirudhjanjirala@gmail.com',
    position: [-2.25, -1.15, -0.35],
    focusCameraPos: [-0.85, -1.0, 2.5],
    focusLookAt: [-1.35, -1.0, -0.35],
  },
];

export interface StorySlide {
  id: number;
  eyebrow: string;
  caption: string;
  kind: 'vectors' | 'architecture' | 'metric' | 'opensource';
}

export const PARTICLE_STORIES: StorySlide[] = [
  {
    id: 0,
    eyebrow: 'Story 01 · Full 360° Geometry',
    caption: '3,763 depth-carved vector contours + 90,000 points across all 360°.',
    kind: 'vectors',
  },
  {
    id: 1,
    eyebrow: 'Story 02 · Architecture in Motion',
    caption: 'Next.js 16 & React 19 wired directly to typed FastAPI & SQL.',
    kind: 'architecture',
  },
  {
    id: 2,
    eyebrow: 'Story 03 · Built for Real Scale',
    caption: '40,800+ equities, crypto & FX assets tracked in Agam-Paper-Trading.',
    kind: 'metric',
  },
  {
    id: 3,
    eyebrow: 'Story 04 · Upstream Craft',
    caption: 'Merged contributions to Red Hat AAP, Intel OpenVINO GenAI & Keras.',
    kind: 'opensource',
  },
];
