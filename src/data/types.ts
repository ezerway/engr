export type CircuitType =
  | 'pcb-material'
  | 'semiconductor-pn'
  | 'passive-rc'
  | 'bjt-bias'
  | 'mosfet-d'
  | 'ic-pinout'
  | 'amp-ec'
  | 'darlington'
  | 'cascode'
  | 'diff-amp'
  | 'schmitt'
  | 'astable-bjt'
  | 'oscillator-lc'
  | 'phase-shift'
  | 'reg-linear'
  | 'reg-feedback'
  | 'push-pull'
  | 'pc-maintenance'
  | 'pc-diagnostic'
  | 'pc-bios'
  | 'pc-cpu-chipset'
  | 'pc-mainboard-post'
  | 'pc-ram-beep'
  | 'pc-ram-slot'
  | 'pc-storage-hdd'
  | 'laptop-arch'
  | 'laptop-bga-chipset'
  | 'laptop-power-seq'
  | 'laptop-lcd-inverter'
  | 'laptop-battery-adapter'
  | 'power-scr'
  | 'power-triac'
  | 'power-dcdc-buck'
  | 'power-inverter-igbt'
  | 'digital-logic-gate'
  | 'digital-flipflop'
  | 'plc-star-delta'
  | 'plc-ladder';

export type WaveMode =
  | 'dc-clean'
  | 'amp-sine'
  | 'invert-sine'
  | 'sine'
  | 'square'
  | 'sine-to-square'
  | 'push-pull-wave';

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
  circuitType: CircuitType;
  sliderLabel: string;
  sliderMin: number;
  sliderMax: number;
  sliderDefault: number;
  sliderUnit: string;
  meters: { v: string; i: string; f: string };
  waveMode: WaveMode;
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

export interface BookSummary {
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
  chapterCount: number;
  stageIds: string[];
  stageTiers: Record<string, number>;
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
