import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ArrowLeft, ArrowRight, CheckCircle2, LucideAngularModule } from 'lucide-angular';
import { StudySessionStore } from '../../core/state/study-session.store';
import { LoadingSkeletonComponent } from '../../shared/components/loading-skeleton/loading-skeleton.component';
import { FeedbackPanelComponent } from './components/feedback-panel/feedback-panel.component';
import { QuizCardComponent } from './components/quiz-card/quiz-card.component';
import { QuizProgressBarComponent } from './components/quiz-progress-bar/quiz-progress-bar.component';

@Component({
  selector: 'jarvis-quiz-environment',
  standalone: true,
  imports: [
    LucideAngularModule,
    QuizProgressBarComponent,
    QuizCardComponent,
    FeedbackPanelComponent,
    LoadingSkeletonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (store.session(); as activeSession) {
      <section class="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
        <jarvis-quiz-progress-bar
          [sessionTitle]="activeSession.title"
          [questions]="activeSession.questions"
          [currentIndex]="store.currentQuestionIndex()"
          [progressPercent]="store.progressPercent()"
          [submissions]="store.submissions()"
          (selectQuestion)="store.goToQuestion($event)"
          (backToWorkspace)="store.returnToWorkspace()"
        />

        @if (store.currentQuestion(); as question) {
          <jarvis-quiz-card
            [question]="question"
            [submission]="store.currentSubmission()"
            [isEvaluating]="store.isEvaluating()"
            (optionSelected)="store.selectMultipleChoiceOption($event)"
            (essaySubmitted)="store.submitEssayAnswer($event)"
          />
        }

        @if (store.isEvaluating()) {
          <jarvis-loading-skeleton mode="evaluation" />
        } @else if (store.currentSubmission()?.feedback; as feedback) {
          <jarvis-feedback-panel [feedback]="feedback" [calm]="store.isCalmMode()" />
        }

        <!-- Footer Navigation -->
        <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            [disabled]="store.currentQuestionIndex() === 0"
            (click)="store.previousQuestion()"
            class="inline-flex items-center gap-2 rounded-full border border-[#1C1917]/12 bg-[#FFFDF9]/80 px-4 py-2.5 text-xs font-semibold text-[#1C1917] transition-all hover:border-[#1C1917]/25 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <lucide-icon [img]="PrevIcon" [size]="15" [strokeWidth]="2" />
            <span>Anterior</span>
          </button>

          <div class="flex items-center gap-2.5">
            @if (store.answeredCount() > 0 && !isLastQuestion()) {
              <button
                type="button"
                (click)="store.finishSession()"
                class="inline-flex items-center gap-1.5 rounded-full border border-[#1C1917]/12 bg-[#FFFDF9]/75 px-4 py-2.5 text-xs font-medium text-[#57534E] transition-colors hover:text-[#1C1917]"
              >
                <lucide-icon [img]="SummaryIcon" [size]="14" [strokeWidth]="2" />
                <span>Encerrar agora</span>
              </button>
            }

            <button
              type="button"
              (click)="store.nextQuestion()"
              [class]="
                store.currentSubmission()?.feedback
                  ? 'solar-cta-gradient'
                  : 'border border-[#1C1917]/15 bg-[#1C1917] text-[#FFFDF9] hover:bg-[#2B2623]'
              "
              class="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all duration-250"
            >
              <span>{{ isLastQuestion() ? 'Ver Síntese da Sessão' : 'Próxima Questão' }}</span>
              <lucide-icon [img]="NextIcon" [size]="15" [strokeWidth]="2" />
            </button>
          </div>
        </div>
      </section>
    }
  `,
})
export class QuizEnvironmentComponent {
  protected readonly store = inject(StudySessionStore);

  protected readonly PrevIcon = ArrowLeft;
  protected readonly NextIcon = ArrowRight;
  protected readonly SummaryIcon = CheckCircle2;

  protected readonly isLastQuestion = computed(
    () => this.store.currentQuestionIndex() >= this.store.totalQuestions() - 1,
  );
}
