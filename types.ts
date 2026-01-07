
export enum SessionMode {
  LIVE_CAMERA = 'LIVE_CAMERA',
  LIVE_NO_CAMERA = 'LIVE_NO_CAMERA',
  TEACHER_ONLY = 'TEACHER_ONLY',
  RECORDED = 'RECORDED'
}

export interface EngagementPoint {
  time: number;
  score: number;
}

export interface ClassroomEvent {
  id: string;
  time: number;
  type: 'engagement_drop' | 'ai_suggestion' | 'engagement_rise' | 'milestone';
  message: string;
  category: 'AI_ASSIST' | 'SYSTEM' | 'STUDENT';
  data?: any;
}

export interface SessionData {
  topic: string;
  mode: SessionMode;
  startTime: number;
  events: ClassroomEvent[];
  engagementHistory: EngagementPoint[];
  materials?: string[]; // PDF names
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface SessionReport {
  summary: string;
  combinedNotes: string;
  quiz: QuizQuestion[];
  engagementSummary: string;
}
