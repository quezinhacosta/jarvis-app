import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { AiFeedback } from '../../../../core/models/study.models';
import { EditorialHeadingComponent } from '../../../../shared/components/editorial-heading/editorial-heading.component';
import { SolarGradientCardComponent } from '../../../../shared/components/solar-gradient-card/solar-gradient-card.component';
import {
  StarBulletItem,
  StarBulletListComponent,
} from '../../../../shared/components/star-bullet-list/star-bullet-list.component';
import { StarburstIconComponent } from '../../../../shared/components/starburst-icon/starburst-icon.component';

@Component({
  selector: 'jarvis-feedback-panel',
  standalone: true,
  imports: [
    SolarGradientCardComponent,
    EditorialHeadingComponent,
    StarBulletListComponent,
    StarburstIconComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="animate-editorial-enter">
      <jarvis-solar-gradient-card variant="diffuse" [calm]="calm()">
        <div class="space-y-5">
          <!-- Header & Score Badge -->
          <div class="flex flex-wrap items-start justify-between gap-4 border-b border-[#1C1917]/8 pb-4">
            <jarvis-editorial-heading
              eyebrow="Correção Comentada · Jarvis IA"
              [prefixText]="feedback().isCorrect ? 'Raciocínio' : 'Ajuste de'"
              [scriptAccent]="feedback().isCorrect ? 'preciso' : 'rota'"
              size="card"
            />

            <div class="flex items-center gap-2">
              <span
                class="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold"
                [class.bg-[#D9E8C4]]="feedback().isCorrect"
                [class.text-[#2C4722]]="feedback().isCorrect"
                [class.bg-[#FF6B5B]/20]="!feedback().isCorrect"
                [class.text-[#8A2F24]]="!feedback().isCorrect"
              >
                <jarvis-starburst-icon
                  variant="sparkle"
                  [size]="12"
                  [color]="feedback().isCorrect ? '#3B632C' : '#B93E30'"
                />
                <span>{{ feedback().isCorrect ? 'Acerto conceitual' : 'Revisão recomendada' }}</span>
                <span class="opacity-75">· {{ feedback().scorePercent }}%</span>
              </span>
            </div>
          </div>

          <!-- Star-bullet structured feedback -->
          <jarvis-star-bullet-list
            [items]="feedbackItems()"
            marker="sparkle"
            markerColor="#E88D2A"
          />
        </div>
      </jarvis-solar-gradient-card>
    </div>
  `,
})
export class FeedbackPanelComponent {
  readonly feedback = input.required<AiFeedback>();
  readonly calm = input<boolean>(false);

  protected readonly feedbackItems = computed<readonly StarBulletItem[]>(() => {
    const fb = this.feedback();
    return [
      { label: 'Diagnóstico', text: fb.diagnosis },
      { label: 'Explicação Conceitual', text: fb.conceptualExplanation },
      { label: 'Próximo Passo', text: fb.nextStepTip },
    ];
  });
}
