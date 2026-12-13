import { Injectable, computed, inject, signal } from '@angular/core';
import { take } from 'rxjs';
import {
  AppView,
  DifficultyLevel,
  FocusMode,
  PracticeFormat,
  QuestionSubmissionState,
  StudySession,
  StudySubtopic,
} from '../models/study.models';
import { StudyApiService } from '../services/study-api.service';

@Injectable({ providedIn: 'root' })
export class StudySessionStore {
  private readonly api = inject(StudyApiService);

  // Theme & navigation state
  readonly focusMode = signal<FocusMode>('solar');
  readonly activeView = signal<AppView>('workspace');

  // Creation draft state
  readonly topicText = signal<string>('');
  readonly pdfFile = signal<File | null>(null);
  readonly difficulty = signal<DifficultyLevel>('intermediario');
  readonly format = signal<PracticeFormat>('multipla_escolha');
  readonly questionCount = signal<number>(5);

  // Active study session state
  readonly isGenerating = signal<boolean>(false);
  readonly isEvaluating = signal<boolean>(false);
  readonly errorMessage = signal<string | null>(null);
  readonly session = signal<StudySession | null>(null);
  readonly currentQuestionIndex = signal<number>(0);
  readonly submissions = signal<Record<string, QuestionSubmissionState>>({});

  readonly isCalmMode = computed(() => this.focusMode() === 'calm');

  readonly canGenerate = computed(
    () =>
      !this.isGenerating() &&
      (this.topicText().trim().length >= 3 || this.pdfFile() !== null),
  );

  readonly totalQuestions = computed(() => this.session()?.questions.length ?? 0);

  readonly currentQuestion = computed(() => {
    const active = this.session();
    if (!active || active.questions.length === 0) {
      return null;
    }
    return active.questions[this.currentQuestionIndex()] ?? null;
  });

  readonly currentSubmission = computed(() => {
    const question = this.currentQuestion();
    if (!question) {
      return undefined;
    }
    return this.submissions()[question.id];
  });

  readonly answeredCount = computed(() => {
    const map = this.submissions();
    return Object.values(map).filter((entry) => Boolean(entry.feedback)).length;
  });

  readonly correctCount = computed(() => {
    const map = this.submissions();
    return Object.values(map).filter((entry) => entry.feedback?.isCorrect).length;
  });

  readonly averageScorePercent = computed(() => {
    const evaluated = Object.values(this.submissions())
      .map((entry) => entry.feedback?.scorePercent)
      .filter((score): score is number => typeof score === 'number');

    if (evaluated.length === 0) {
      return 0;
    }
    const sum = evaluated.reduce((acc, value) => acc + value, 0);
    return Math.round(sum / evaluated.length);
  });

  readonly progressPercent = computed(() => {
    const total = this.totalQuestions();
    if (total === 0) {
      return 0;
    }
    return Math.round(((this.currentQuestionIndex() + 1) / total) * 100);
  });

  readonly previewSubtopics = computed<readonly StudySubtopic[]>(() => {
    const active = this.session();
    if (active) {
      return active.subtopics;
    }

    const rawTopic = this.topicText().trim();
    const file = this.pdfFile();
    const subject = rawTopic
      ? rawTopic.split('\n')[0].slice(0, 38)
      : file
        ? file.name.replace(/\.pdf$/i, '')
        : 'seu material de estudo';

    return [
      {
        id: 'preview-1',
        title: `Núcleo conceitual de ${subject}`,
        summary: 'Mapeamento dos conceitos-chave e definições estruturantes.',
        weightLabel: 'Eixo 01',
      },
      {
        id: 'preview-2',
        title: 'Relações causais e aplicação prática',
        summary: 'Exercícios contextuais calibrados para o nível selecionado.',
        weightLabel: 'Eixo 02',
      },
      {
        id: 'preview-3',
        title: 'Diagnóstico de lacunas e síntese',
        summary: 'Feedback editorial imediato com foco em retenção.',
        weightLabel: 'Eixo 03',
      },
    ];
  });

  toggleFocusMode(): void {
    this.focusMode.update((mode) => (mode === 'solar' ? 'calm' : 'solar'));
  }

  setView(view: AppView): void {
    this.activeView.set(view);
  }

  setTopicText(value: string): void {
    this.topicText.set(value);
    this.errorMessage.set(null);
  }

  setPdfFile(file: File | null): void {
    this.pdfFile.set(file);
    this.errorMessage.set(null);
  }

  setDifficulty(level: DifficultyLevel): void {
    this.difficulty.set(level);
  }

  setFormat(format: PracticeFormat): void {
    this.format.set(format);
  }

  setQuestionCount(count: number): void {
    this.questionCount.set(count);
  }

  generateSession(): void {
    if (!this.canGenerate()) {
      this.errorMessage.set('Digite um tópico de estudo ou envie um PDF para iniciar.');
      return;
    }

    this.errorMessage.set(null);
    this.isGenerating.set(true);

    this.api
      .generateStudySession({
        topicText: this.topicText(),
        difficulty: this.difficulty(),
        format: this.format(),
        questionCount: this.questionCount(),
        pdfFile: this.pdfFile(),
      })
      .pipe(take(1))
      .subscribe({
        next: (createdSession) => {
          this.session.set(createdSession);
          this.submissions.set({});
          this.currentQuestionIndex.set(0);
          this.isGenerating.set(false);
          this.activeView.set('quiz');
        },
        error: () => {
          this.isGenerating.set(false);
          this.errorMessage.set('Não foi possível gerar a sessão agora. Tente novamente.');
        },
      });
  }

  selectMultipleChoiceOption(optionId: string): void {
    const activeSession = this.session();
    const question = this.currentQuestion();
    if (!activeSession || !question || this.isEvaluating()) {
      return;
    }

    // Prevent changing already evaluated multiple-choice answer
    if (this.submissions()[question.id]?.feedback) {
      return;
    }

    this.submissions.update((prev) => ({
      ...prev,
      [question.id]: {
        ...prev[question.id],
        selectedOptionId: optionId,
      },
    }));

    this.isEvaluating.set(true);
    this.api
      .evaluateAnswer({
        sessionId: activeSession.sessionId,
        question,
        selectedOptionId: optionId,
      })
      .pipe(take(1))
      .subscribe({
        next: (feedback) => {
          this.submissions.update((prev) => ({
            ...prev,
            [question.id]: {
              ...prev[question.id],
              selectedOptionId: optionId,
              feedback,
            },
          }));
          this.isEvaluating.set(false);
        },
        error: () => {
          this.isEvaluating.set(false);
        },
      });
  }

  submitEssayAnswer(essayText: string): void {
    const activeSession = this.session();
    const question = this.currentQuestion();
    const trimmed = essayText.trim();
    if (!activeSession || !question || !trimmed || this.isEvaluating()) {
      return;
    }

    this.submissions.update((prev) => ({
      ...prev,
      [question.id]: {
        ...prev[question.id],
        essayAnswer: trimmed,
      },
    }));

    this.isEvaluating.set(true);
    this.api
      .evaluateAnswer({
        sessionId: activeSession.sessionId,
        question,
        essayAnswer: trimmed,
      })
      .pipe(take(1))
      .subscribe({
        next: (feedback) => {
          this.submissions.update((prev) => ({
            ...prev,
            [question.id]: {
              ...prev[question.id],
              essayAnswer: trimmed,
              feedback,
            },
          }));
          this.isEvaluating.set(false);
        },
        error: () => {
          this.isEvaluating.set(false);
        },
      });
  }

  goToQuestion(index: number): void {
    const total = this.totalQuestions();
    if (index >= 0 && index < total) {
      this.currentQuestionIndex.set(index);
    }
  }

  nextQuestion(): void {
    const nextIdx = this.currentQuestionIndex() + 1;
    if (nextIdx < this.totalQuestions()) {
      this.currentQuestionIndex.set(nextIdx);
    } else {
      this.activeView.set('summary');
    }
  }

  previousQuestion(): void {
    const prevIdx = this.currentQuestionIndex() - 1;
    if (prevIdx >= 0) {
      this.currentQuestionIndex.set(prevIdx);
    }
  }

  finishSession(): void {
    this.activeView.set('summary');
  }

  restartCurrentSession(): void {
    if (!this.session()) {
      return;
    }
    this.submissions.set({});
    this.currentQuestionIndex.set(0);
    this.activeView.set('quiz');
  }

  returnToWorkspace(): void {
    this.activeView.set('workspace');
  }
}
