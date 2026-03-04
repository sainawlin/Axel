
import { Language } from './translations';

export interface DayTask {
  dayNumber: number;
  title: string;
  task: string;
  whyItWorks: string;
  toolsNeeded?: string[];
}

export interface SkillPlan {
  skillName: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  days: DayTask[];
}

export type AppState = 'IDLE' | 'LOADING' | 'PLAN_READY' | 'ERROR';

export interface I18nContext {
  language: Language;
  t: any;
}
