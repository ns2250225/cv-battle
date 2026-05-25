import { create } from 'zustand';

export interface Candidate {
  name: string;
  resumeContent: string;
  jdContent: string;
  analysis?: {
    matchScore: number;
    highlights: string[];
    risks: string[];
    coreSkills: string[];
  };
}

export interface Question {
  id: string;
  type: string;
  question: string;
  intent: string;
  difficulty: number;
  follow_up: string[];
  score_points: string[];
}

export interface ReportData {
  summary: string;
  strengths: string[];
  weaknesses: string[];
  radarData: {
    tech: number;
    communication: number;
    logic: number;
    experience: number;
    learning: number;
    business: number;
    teamwork: number;
    stability: number;
  };
  recommendation: string;
}

interface InterviewState {
  candidate: Candidate | null;
  questions: Question[];
  currentQuestionIndex: number;
  scores: Record<string, number>;
  notes: Record<string, string>;
  report: ReportData | null;
  
  setCandidate: (data: Candidate) => void;
  setCandidateAnalysis: (analysis: Candidate['analysis']) => void;
  setQuestions: (questions: Question[]) => void;
  setCurrentQuestion: (index: number) => void;
  updateQuestionScore: (id: string, score: number) => void;
  updateQuestionNotes: (id: string, notes: string) => void;
  setReport: (report: ReportData) => void;
  reset: () => void;
}

export const useStore = create<InterviewState>((set) => ({
  candidate: null,
  questions: [],
  currentQuestionIndex: 0,
  scores: {},
  notes: {},
  report: null,
  
  setCandidate: (data) => set({ candidate: data }),
  setCandidateAnalysis: (analysis) => set((state) => ({ 
    candidate: state.candidate ? { ...state.candidate, analysis } : null 
  })),
  setQuestions: (questions) => set({ questions }),
  setCurrentQuestion: (index) => set({ currentQuestionIndex: index }),
  updateQuestionScore: (id, score) => set((state) => ({ 
    scores: { ...state.scores, [id]: score } 
  })),
  updateQuestionNotes: (id, notes) => set((state) => ({ 
    notes: { ...state.notes, [id]: notes } 
  })),
  setReport: (report) => set({ report }),
  reset: () => set({ 
    candidate: null, 
    questions: [], 
    currentQuestionIndex: 0, 
    scores: {}, 
    notes: {},
    report: null 
  }),
}));
