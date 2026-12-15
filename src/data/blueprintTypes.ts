export type EpistemicMarker = 'حقيقة' | 'توصية' | 'افتراض' | 'تحقق حي' | 'يتطلب PoC';

export interface TocGroup {
  id: string;
  title: string;
  sectionIds: number[];
}

export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface CurriculumLevel {
  code: string;
  phase: 'أ' | 'ب' | 'ج' | 'د' | 'هـ';
  track: 'AI-First' | 'مشترك' | 'الالتقاء';
  title: string;
  hours: string;
  prereq: string;
  objectives: string;
  skills: string;
  lab: string;
  projectOrExercise: string;
  passCriteria: string;
  pitfalls: string;
}

export interface RoadmapPhase {
  phase: string;
  wave: 'Wave 1 (MVP)' | 'Wave 2' | 'Wave 3' | 'Wave 4';
  duration: string;
  dependencies: string;
  deliverables: string;
  topRisk: string;
  acceptanceAndKpis: string;
}

export interface RiskItem {
  id: string;
  risk: string;
  likelihood: string;
  impact: string;
  priority: 'P0' | 'P1' | 'P2';
  mitigation: string;
  fallback: string;
  acceptanceCondition: string;
}

export interface DiagramSpec {
  id: string;
  title: string;
  caption: string;
  code: string;
}

export interface VerificationSource {
  name: string;
  url: string;
  scope: string;
}
