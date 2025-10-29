/**
 * Tipos globales para AI Growth Lab Hub
 */

export type ViewMode = "neon" | "focus";

export interface User {
  id: string;
  email?: string;
  alias: string;
  industry?: string;
  role?: string;
  interests?: string[];
  goals2026?: string[];
  contactPreferences?: {
    linkedin?: string;
    whatsapp?: string;
  };
  isAdmin?: boolean;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  startTime: Date;
  endTime: Date;
  status: "upcoming" | "live" | "completed";
  type: "talk" | "checkpoint" | "quiz" | "qa" | "networking";
  resources?: Resource[];
}

export interface Checkpoint {
  id: string;
  moduleId: string;
  title: string;
  steps: CheckpointStep[];
  timeLimit?: number; // en segundos
  points: number;
  completedBy?: string[]; // user IDs
}

export interface CheckpointStep {
  id: string;
  order: number;
  title: string;
  description: string;
  type: "text" | "input" | "choice";
  validation?: {
    required?: boolean;
    minLength?: number;
    pattern?: string;
  };
  completed?: boolean;
}

export interface Quiz {
  id: string;
  moduleId: string;
  title: string;
  questions: QuizQuestion[];
  timeLimit?: number;
  isActive: boolean;
  showScoreboard: boolean;
  points: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  suggestedLinks?: string[];
}

export interface QuizAttempt {
  id: string;
  quizId: string;
  userId: string;
  answers: number[];
  score: number;
  completedAt: Date;
  timeSpent: number; // en segundos
}

export interface QAQuestion {
  id: string;
  moduleId: string;
  userId: string;
  userAlias: string;
  question: string;
  upvotes: string[]; // user IDs
  status: "pending" | "active" | "answered";
  answer?: string;
  createdAt: Date;
}

export interface Poll {
  id: string;
  moduleId: string;
  question: string;
  options: PollOption[];
  isActive: boolean;
  showResults: boolean;
  createdAt: Date;
}

export interface PollOption {
  id: string;
  text: string;
  votes: string[]; // user IDs
}

export interface Resource {
  id: string;
  moduleId: string;
  title: string;
  description?: string;
  type: "pdf" | "video" | "link" | "template" | "tool";
  url: string;
  thumbnail?: string;
  downloadable: boolean;
  savedBy?: string[]; // user IDs
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  criteria: {
    type: "checkpoint" | "quiz" | "qa" | "participation";
    threshold: number;
  };
}

export interface UserProgress {
  userId: string;
  completedCheckpoints: string[];
  completedQuizzes: string[];
  totalPoints: number;
  badges: string[];
  savedResources: string[];
  connections: string[];
  plan2026?: Plan2026;
}

export interface Plan2026 {
  userId: string;
  objectives: string[];
  funnel: {
    awareness: string[];
    consideration: string[];
    conversion: string[];
    retention: string[];
  };
  tactics: string[];
  kpis: string[];
  timeline: {
    "30days": string[];
    "60days": string[];
    "90days": string[];
  };
  generatedAt: Date;
  exportedToNotion?: boolean;
}

export interface EventStatus {
  isLive: boolean;
  currentModule?: Module;
  nextModule?: Module;
  serverTime: Date;
}
