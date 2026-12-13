import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import { Check, Clock, LucideAngularModule, Send, X } from 'lucide-angular';
import { QuestionSubmissionState, StudyQuestion } from '../../../../core/models/study.models';
import { GrainOverlayComponent } from '../../../../shared/components/grain-overlay/grain-overlay.component';
import { StarburstIconComponent } from '../../../../shared/components/starburst-icon/starburst-icon.component';

@Component({
  selector: 'jarvis-quiz-card',
  standalone: true,
  imports: [LucideAngularModule, GrainOverlayComponent, StarburstIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="animate-editorial-enter relative overflow-hidden rounded-[28px] border border-[#1C1917]/10 bg-[#F7F3EB]/94 p-6 shadow-[0_24px_60px_-30px_rgba(28,25,23,0.16)] sm:p-10"
    >
      <jarvis-grain-overlay [opacity]="0.04" blendMode="multiply" />

      <div class="relative z-20 space-y-6">
        <!-- Header Meta -->
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[#1C1917]/8 pb-4">
          <div class="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#E86A24]">
            <jarvis-starburst-icon variant="sunburst" [size]="15" color="#E88D2A" />
            <span>{{ question().subtopicTitle }}</span>
          </div>

          <div class="inline-flex items-center gap-1.5 rounded-full bg-[#EFECE6] px-3 py-1 text-xs font-medium text-[#57534E]">
            <lucide-icon [img]="ClockIcon" [size]="13" [strokeWidth]="1.8" />
            <span>~{{ question().estimatedMinutes }} min</span>
          </div>
        </div>

        <!-- Optional Context Excerpt -->
        @if (question().contextExcerpt; as excerpt) {
          <p class="border-l-2 border-[#E88D2A]/70 pl-3.5 text-xs italic leading-relaxed text-[#57534E] sm:text-sm">
            {{ excerpt }}
          </p>
        }

        <!-- Question Enunciation -->
        <h2 class="font-display text-2xl leading-[1.24] text-[#1C1917] sm:text-[1.85rem]">
          {{ question().prompt }}
        </h2>

        <!-- Multiple Choice Options -->
        @if (question().type === 'multipla_escolha' && question().options; as options) {
          <div class="space-y-3 pt-1" role="radiogroup" [attr.aria-label]="question().prompt">
            @for (opt of options; track opt.id) {
              @let state = getOptionState(opt.id);
              <button
                type="button"
                role="radio"
                [attr.aria-checked]="submission()?.selectedOptionId === opt.id"
                [disabled]="isLocked()"
                (click)="optionSelected.emit(opt.id)"
                [class]="optionClasses(state)"
                class="group flex w-full items-start gap-3.5 rounded-2xl p-4 text-left transition-all duration-250 disabled:cursor-default"
              >
                <span
                  [class]="badgeClasses(state)"
                  class="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold transition-colors"
                >
                  @if (state === 'correct') {
                    <lucide-icon [img]="CheckIcon" [size]="14" [strokeWidth]="2.4" />
                  } @else if (state === 'incorrect') {
                    <lucide-icon [img]="CloseIcon" [size]="14" [strokeWidth]="2.4" />
                  } @else {
                    {{ opt.label }}
                  }
                </span>

                <span class="flex-1 text-sm leading-relaxed text-[#1C1917] sm:text-[15px]">
                  {{ opt.text }}
                </span>
              </button>
            }
          </div>
        } @else {
          <!-- Essay Question Mode -->
          <div class="space-y-4 pt-1">
            @if (question().expectedConcepts?.length) {
              <div class="rounded-2xl border border-[#1C1917]/8 bg-[#EFECE6]/65 px-4 py-3">
                <p class="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                  Eixos esperados na sua argumentação
                </p>
                <div class="flex flex-wrap gap-2">
                  @for (concept of question().expectedConcepts ?? []; track concept) {
                    <span class="inline-flex items-center gap-1.5 rounded-full bg-[#FFFDF9]/85 px-2.5 py-1 text-xs text-[#57534E]">
                      <jarvis-starburst-icon variant="sparkle" [size]="10" color="#E88D2A" />
                      {{ concept }}
                    </span>
                  }
                </div>
              </div>
            }

            <div class="space-y-2">
              <textarea
                rows="5"
                [value]="essayDraft()"
                [disabled]="isLocked()"
                (input)="onEssayInput($event)"
                placeholder="Desenvolva sua explicação conceitual com clareza, citando mecanismos e critérios práticos..."
                class="w-full resize-y rounded-2xl border border-[#1C1917]/14 bg-[#FFFDF9]/90 px-4 py-3.5 text-sm leading-relaxed text-[#1C1917] placeholder:text-[#57534E]/60 transition-all focus:border-[#E88D2A] focus:bg-[#FFFDF9] focus:outline-none focus:ring-4 focus:ring-[#FFB800]/18 disabled:opacity-80"
              ></textarea>

              <div class="flex flex-wrap items-center justify-between gap-3">
                <span class="text-xs text-[#57534E]">
                  {{ wordCount() }} {{ wordCount() === 1 ? 'palavra' : 'palavras' }} · {{ essayDraft().length }} caracteres
                </span>

                @if (!submission()?.feedback) {
                  <button
                    type="button"
                    [disabled]="essayDraft().trim().length < 5 || isEvaluating()"
                    (click)="submitEssay()"
                    class="solar-cta-gradient relative inline-flex items-center gap-2 overflow-hidden rounded-xl px-5 py-2.5 text-xs font-semibold tracking-wide transition-all disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <lucide-icon [img]="SendIcon" [size]="14" [strokeWidth]="2" />
                    <span>{{ isEvaluating() ? 'Avaliando...' : 'Avaliar Resposta' }}</span>
                  </button>
                }
              </div>
            </div>
          </div>
        }
      </div>
    </article>
  `,
})
export class QuizCardComponent {
  readonly question = input.required<StudyQuestion>();
  readonly submission = input<QuestionSubmissionState | undefined>(undefined);
  readonly isEvaluating = input<boolean>(false);

  readonly optionSelected = output<string>();
  readonly essaySubmitted = output<string>();

  protected readonly essayDraft = signal('');

  protected readonly ClockIcon = Clock;
  protected readonly CheckIcon = Check;
  protected readonly CloseIcon = X;
  protected readonly SendIcon = Send;

  protected readonly isLocked = computed(
    () => Boolean(this.submission()?.feedback) || this.isEvaluating(),
  );

  protected readonly wordCount = computed(() => {
    const trimmed = this.essayDraft().trim();
    return trimmed ? trimmed.split(/\s+/).length : 0;
  });

  constructor() {
    effect(() => {
      // Sync local essay draft whenever question or saved submission changes
      this.question();
      const saved = this.submission()?.essayAnswer ?? '';
      this.essayDraft.set(saved);
    });
  }

  onEssayInput(event: Event): void {
    const el = event.target as HTMLTextAreaElement;
    this.essayDraft.set(el.value);
  }

  submitEssay(): void {
    const trimmed = this.essayDraft().trim();
    if (trimmed.length >= 5) {
      this.essaySubmitted.emit(trimmed);
    }
  }

  getOptionState(optionId: string): 'idle' | 'selected' | 'correct' | 'incorrect' | 'muted' {
    const sub = this.submission();
    const feedback = sub?.feedback;
    const isChosen = sub?.selectedOptionId === optionId;

    if (!feedback) {
      return isChosen ? 'selected' : 'idle';
    }

    const correctId = this.question().correctOptionId;
    if (optionId === correctId) {
      return 'correct';
    }
    if (isChosen && !feedback.isCorrect) {
      return 'incorrect';
    }
    return 'muted';
  }

  optionClasses(state: 'idle' | 'selected' | 'correct' | 'incorrect' | 'muted'): string {
    switch (state) {
      case 'selected':
        return 'editorial-border-gradient shadow-xs';
      case 'correct':
        return 'border border-[#5F8A47]/45 bg-[#D9E8C4]/58 shadow-xs';
      case 'incorrect':
        return 'border border-[#C84638]/40 bg-[#FF6B5B]/15';
      case 'muted':
        return 'border border-[#1C1917]/8 bg-[#FFFDF9]/50 opacity-65';
      default:
        return 'border border-[#1C1917]/10 bg-[#FFFDF9]/82 hover:border-[#E88D2A]/50 hover:bg-[#EFECE6]/72';
    }
  }

  badgeClasses(state: 'idle' | 'selected' | 'correct' | 'incorrect' | 'muted'): string {
    switch (state) {
      case 'selected':
        return 'bg-[#E86A24] text-[#FFFDF9]';
      case 'correct':
        return 'bg-[#466E32] text-[#FFFDF9]';
      case 'incorrect':
        return 'bg-[#B93E30] text-[#FFFDF9]';
      default:
        return 'border border-[#1C1917]/12 bg-[#F7F3EB] text-[#57534E] group-hover:border-[#E88D2A]/45 group-hover:text-[#1C1917]';
    }
  }
}
