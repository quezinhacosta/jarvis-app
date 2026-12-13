export type FocusMode = 'solar' | 'calm';

export type AppView = 'workspace' | 'quiz' | 'summary';

export type DifficultyLevel = 'iniciante' | 'intermediario' | 'avancado';

export type PracticeFormat = 'multipla_escolha' | 'dissertativa' | 'simulado_rapido';

export interface StudySubtopic {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly weightLabel: string;
}

export interface MultipleChoiceOption {
  readonly id: string;
  readonly label: string;
  readonly text: string;
}

export interface StudyQuestion {
  readonly id: string;
  readonly order: number;
  readonly type: 'multipla_escolha' | 'dissertativa';
  readonly subtopicTitle: string;
  readonly prompt: string;
  readonly contextExcerpt?: string;
  readonly options?: readonly MultipleChoiceOption[];
  readonly correctOptionId?: string;
  readonly expectedConcepts?: readonly string[];
  readonly estimatedMinutes: number;
}

export interface AiFeedback {
  readonly questionId: string;
  readonly isCorrect: boolean;
  readonly scorePercent: number;
  readonly diagnosis: string;
  readonly conceptualExplanation: string;
  readonly nextStepTip: string;
}

export interface StudySession {
  readonly sessionId: string;
  readonly title: string;
  readonly sourceType: 'topic' | 'pdf' | 'hybrid';
  readonly sourceFileName?: string;
  readonly difficulty: DifficultyLevel;
  readonly format: PracticeFormat;
  readonly subtopics: readonly StudySubtopic[];
  readonly questions: readonly StudyQuestion[];
  readonly createdAtIso: string;
  readonly isSimulatedFallback: boolean;
}

export interface GenerateStudyRequest {
  readonly topicText: string;
  readonly difficulty: DifficultyLevel;
  readonly format: PracticeFormat;
  readonly questionCount: number;
  readonly pdfFile: File | null;
}

export interface EvaluateAnswerRequest {
  readonly sessionId: string;
  readonly question: StudyQuestion;
  readonly selectedOptionId?: string;
  readonly essayAnswer?: string;
}

export interface QuestionSubmissionState {
  readonly selectedOptionId?: string;
  readonly essayAnswer?: string;
  readonly feedback?: AiFeedback;
}
