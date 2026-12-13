import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { ArrowLeft, LucideAngularModule } from 'lucide-angular';
import { QuestionSubmissionState, StudyQuestion } from '../../../../core/models/study.models';
import { StarburstIconComponent } from '../../../../shared/components/starburst-icon/starburst-icon.component';

@Component({
  selector: 'jarvis-quiz-progress-bar',
  standalone: true,
  imports: [LucideAngularModule, StarburstIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          (click)="backToWorkspace.emit()"
          class="inline-flex items-center gap-1.5 rounded-full border border-[#1C1917]/10 bg-[#FFFDF9]/75 px-3.5 py-1.5 text-xs font-medium text-[#57534E] transition-colors hover:border-[#1C1917]/20 hover:text-[#1C1917]"
        >
          <lucide-icon [img]="BackIcon" [size]="14" [strokeWidth]="1.9" />
          <span>Editar material</span>
        </button>

        <div class="flex items-center gap-2 text-xs font-medium text-[#57534E]">
          <jarvis-starburst-icon variant="sparkle" [size]="14" color="#E88D2A" />
          <span>
            Questão <strong class="font-semibold text-[#1C1917]">{{ currentIndex() + 1 }}</strong>
            de {{ questions().length }}
          </span>
          <span class="hidden sm:inline text-[#57534E]/70">· {{ sessionTitle() }}</span>
        </div>
      </div>

      <!-- Minimalist Progress Line with Moving 4-Point Sparkle -->
      <div class="relative py-2">
        <div class="h-1 w-full overflow-hidden rounded-full bg-[#1C1917]/10">
          <div
            class="h-full rounded-full transition-all duration-500 ease-out"
            [style.width.%]="progressPercent()"
            style="background: linear-gradient(90deg, #FF2D95 0%, #FF6F20 55%, #FFB800 100%);"
          ></div>
        </div>

        <div
          class="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-out"
          [style.left.%]="progressPercent()"
        >
          <div class="flex h-6 w-6 items-center justify-center rounded-full bg-[#F7F3EB] shadow-xs">
            <jarvis-starburst-icon variant="sparkle" [size]="15" color="#E88D2A" />
          </div>
        </div>
      </div>

      <!-- Step Pills -->
      <div class="flex flex-wrap items-center gap-1.5" role="navigation" aria-label="Navegação entre questões">
        @for (q of questions(); track q.id; let idx = $index) {
          @let sub = submissions()[q.id];
          <button
            type="button"
            (click)="selectQuestion.emit(idx)"
            class="flex h-7 min-w-7 items-center justify-center rounded-full px-2 text-[11px] font-semibold transition-all"
            [class.bg-[#1C1917]]="idx === currentIndex()"
            [class.text-[#FFFDF9]]="idx === currentIndex()"
            [class.bg-[#D9E8C4]]="idx !== currentIndex() && sub?.feedback?.isCorrect"
            [class.text-[#2C4722]]="idx !== currentIndex() && sub?.feedback?.isCorrect"
            [class.bg-[#FF6B5B]/20]="idx !== currentIndex() && sub?.feedback && !sub?.feedback?.isCorrect"
            [class.text-[#8A2F24]]="idx !== currentIndex() && sub?.feedback && !sub?.feedback?.isCorrect"
            [class.bg-[#FFFDF9]/80]="idx !== currentIndex() && !sub?.feedback"
            [class.text-[#57534E]]="idx !== currentIndex() && !sub?.feedback"
            [class.border]="idx !== currentIndex()"
            [class.border-[#1C1917]/10]="idx !== currentIndex()"
            [attr.aria-current]="idx === currentIndex() ? 'step' : null"
          >
            {{ idx + 1 }}
          </button>
        }
      </div>
    </div>
  `,
})
export class QuizProgressBarComponent {
  readonly sessionTitle = input.required<string>();
  readonly questions = input.required<readonly StudyQuestion[]>();
  readonly currentIndex = input.required<number>();
  readonly progressPercent = input.required<number>();
  readonly submissions = input.required<Record<string, QuestionSubmissionState>>();

  readonly selectQuestion = output<number>();
  readonly backToWorkspace = output<void>();

  protected readonly BackIcon = ArrowLeft;
}
