export type ExperienceAct = 'gate' | 'portrait' | 'mind';

export type BustRenderMode = 'hybrid' | 'vector' | 'particles';

export type MindNodeId = 'portrait' | 'systems' | 'process' | 'ai' | 'contact';

export interface MindNodeMeta {
  id: MindNodeId;
  num: string;
  label: string;
  subtitle: string;
  position: [number, number, number];
  cameraTarget: [number, number, number];
  cameraPos: [number, number, number];
}

export interface ProjectedNode {
  id: MindNodeId;
  x: number;
  y: number;
  visible: boolean;
}

export const MIND_NODES: MindNodeMeta[] = [
  {
    id: 'portrait',
    num: '01',
    label: '3D Bust',
    subtitle: 'Identity · Vector Model',
    position: [0, 0.15, 0.25],
    cameraTarget: [0, 0.12, 0.1],
    cameraPos: [0, 0.12, 3.25],
  },
  {
    id: 'systems',
    num: '02',
    label: 'Systems',
    subtitle: 'Full-Stack · Open Source',
    position: [-2.75, 1.15, -1.2],
    cameraTarget: [-2.2, 0.95, -1.0],
    cameraPos: [-1.1, 1.1, 2.3],
  },
  {
    id: 'process',
    num: '03',
    label: 'Process',
    subtitle: 'Day 1 → Ship Day',
    position: [2.8, 1.2, -1.05],
    cameraTarget: [2.25, 0.95, -0.9],
    cameraPos: [1.15, 1.1, 2.35],
  },
  {
    id: 'ai',
    num: '04',
    label: 'Ask My AI',
    subtitle: 'Interactive Q&A',
    position: [-2.45, -1.25, -0.85],
    cameraTarget: [-1.95, -1.0, -0.7],
    cameraPos: [-0.9, -0.95, 2.45],
  },
  {
    id: 'contact',
    num: '05',
    label: 'Direct Mail',
    subtitle: 'Send to Gmail',
    position: [2.55, -1.15, -0.9],
    cameraTarget: [2.05, -0.95, -0.75],
    cameraPos: [1.0, -0.9, 2.45],
  },
];
