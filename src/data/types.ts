export interface TocItem {
  sec: string;
  name: string;
  page: number;
}

export interface Stage {
  id: string;
  tier: number;
  tierName: string;
  sectionRef: string;
  title: string;
  circuitType: string;
  sliderLabel: string;
  sliderMin: number;
  sliderMax: number;
  sliderDefault: number;
  sliderUnit: string;
  meters: { v: string; i: string; f: string };
  waveMode: string;
  context: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface Chapter {
  id: string;
  code: string;
  pages: string;
  title: string;
  subtitle: string;
  isBoss?: boolean;
  toc: TocItem[];
  stages: Stage[];
}

export interface BookFormula {
  title: string;
  text: string;
}

export type BookAccent = 'sky' | 'emerald' | 'amber' | 'violet';

export interface Book {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  profession: string;
  level: string;
  authors: string;
  pageRange: string;
  accent: BookAccent;
  status: 'available' | 'coming-soon';
  chapters: Chapter[];
  formulas: BookFormula[];
}

export interface InsulationMaterial {
  name: string;
  strength: string;
  temp: string;
  eps: string;
  loss: string;
  app: string;
}

export interface DiagnosticRefItem {
  symptom: string;
  cause: string;
  action: string;
  source: string;
}

export interface PowerRailItem {
  step: string;
  name: string;
  voltage: string;
  note: string;
}

export interface QuickSpecItem {
  category: string;
  label: string;
  value: string;
}
