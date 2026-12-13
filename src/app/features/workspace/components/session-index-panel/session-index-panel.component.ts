import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { StudySessionStore } from '../../../../core/state/study-session.store';
import { IntersectingGeometryComponent } from '../../../../shared/components/intersecting-geometry/intersecting-geometry.component';
import { SolarGradientCardComponent } from '../../../../shared/components/solar-gradient-card/solar-gradient-card.component';
import { StarburstIconComponent } from '../../../../shared/components/starburst-icon/starburst-icon.component';

@Component({
  selector: 'jarvis-session-index-panel',
  standalone: true,
  imports: [
    SolarGradientCardComponent,
    IntersectingGeometryComponent,
    StarburstIconComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <jarvis-solar-gradient-card variant="poster" [calm]="store.isCalmMode()" class="block h-full">
      <div class="relative flex h-full min-h-[470px] flex-col justify-between gap-8">
        <!-- Intersecting lens & concentric ring geometry -->
        <jarvis-intersecting-geometry
          variant="hero"
          [calm]="store.isCalmMode()"
          class="pointer-events-none absolute -right-14 -top-10 h-72 w-72 opacity-65 sm:h-80 sm:w-80"
        />

        <!-- Poster Header -->
        <div class="relative z-10 space-y-3">
          <div
            class="inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em]"
            [class.bg-[#FFFDF9]/18]="!store.isCalmMode()"
            [class.text-[#FFFDF9]]="!store.isCalmMode()"
            [class.bg-[#1C1917]/8]="store.isCalmMode()"
            [class.text-[#1C1917]]="store.isCalmMode()"
          >
            <jarvis-starburst-icon
              variant="sparkle"
              [size]="12"
              [color]="store.isCalmMode() ? '#E86A24' : '#FFEA00'"
            />
            <span>{{ store.session() ? 'Sessão Ativa' : 'Prévia Editorial' }}</span>
          </div>

          <h2
            class="font-display text-3xl leading-[1.06] sm:text-4xl"
            [class.text-[#FFFDF9]]="!store.isCalmMode()"
            [class.solar-text-shadow]="!store.isCalmMode()"
            [class.text-[#1C1917]]="store.isCalmMode()"
          >
            Índice da
            <span
              class="font-script inline-block px-1 text-[1.22em]"
              [class.text-[#FFEA00]]="!store.isCalmMode()"
              [class.text-[#E86A24]]="store.isCalmMode()"
            >
              Sessão
            </span>
          </h2>

          <p
            class="max-w-sm text-xs leading-relaxed sm:text-sm"
            [class.text-[#FFFDF9]/88]="!store.isCalmMode()"
            [class.text-[#57534E]]="store.isCalmMode()"
          >
            Cada subtópico é destilado em questões progressivas com diagnóstico conceitual em tempo real.
          </p>
        </div>

        <!-- Subtopics with 16-point sunburst markers -->
        <ol class="relative z-10 space-y-4">
          @for (subtopic of store.previewSubtopics(); track subtopic.id; let idx = $index) {
            <li
              class="rounded-2xl border p-4 backdrop-blur-md transition-all duration-300"
              [class.border-[#FFFDF9]/25]="!store.isCalmMode()"
              [class.bg-[#1C1917]/16]="!store.isCalmMode()"
              [class.border-[#1C1917]/10]="store.isCalmMode()"
              [class.bg-[#FFFDF9]/68]="store.isCalmMode()"
            >
              <div class="flex items-start gap-3.5">
                <span class="mt-0.5 shrink-0">
                  <jarvis-starburst-icon
                    variant="sunburst"
                    [size]="20"
                    [color]="store.isCalmMode() ? '#E88D2A' : '#FFEA00'"
                  />
                </span>
                <div class="min-w-0 flex-1 space-y-1">
                  <div class="flex items-center justify-between gap-2">
                    <span
                      class="text-[11px] font-semibold uppercase tracking-[0.16em]"
                      [class.text-[#FFEA00]]="!store.isCalmMode()"
                      [class.text-[#E86A24]]="store.isCalmMode()"
                    >
                      0{{ idx + 1 }} · {{ subtopic.weightLabel }}
                    </span>
                  </div>
                  <h3
                    class="font-display text-xl leading-snug"
                    [class.text-[#FFFDF9]]="!store.isCalmMode()"
                    [class.text-[#1C1917]]="store.isCalmMode()"
                  >
                    {{ subtopic.title }}
                  </h3>
                  <p
                    class="text-xs leading-relaxed"
                    [class.text-[#FFFDF9]/82]="!store.isCalmMode()"
                    [class.text-[#57534E]]="store.isCalmMode()"
                  >
                    {{ subtopic.summary }}
                  </p>
                </div>
              </div>
            </li>
          }
        </ol>

        <!-- Dynamic Learning Metrics Preview -->
        <div
          class="relative z-10 grid grid-cols-3 gap-2 rounded-2xl border p-3.5 text-center backdrop-blur-md"
          [class.border-[#FFFDF9]/22]="!store.isCalmMode()"
          [class.bg-[#FFFDF9]/12]="!store.isCalmMode()"
          [class.border-[#1C1917]/10]="store.isCalmMode()"
          [class.bg-[#FFFDF9]/72]="store.isCalmMode()"
        >
          <div>
            <p
              class="font-display text-2xl leading-none"
              [class.text-[#FFFDF9]]="!store.isCalmMode()"
              [class.text-[#1C1917]]="store.isCalmMode()"
            >
              {{ store.questionCount() }}
            </p>
            <p
              class="mt-1 text-[11px] font-medium"
              [class.text-[#FFFDF9]/80]="!store.isCalmMode()"
              [class.text-[#57534E]]="store.isCalmMode()"
            >
              Questões
            </p>
          </div>
          <div
            class="border-x"
            [class.border-[#FFFDF9]/20]="!store.isCalmMode()"
            [class.border-[#1C1917]/10]="store.isCalmMode()"
          >
            <p
              class="font-display text-2xl leading-none"
              [class.text-[#FFFDF9]]="!store.isCalmMode()"
              [class.text-[#1C1917]]="store.isCalmMode()"
            >
              ~{{ estimatedMinutes() }}m
            </p>
            <p
              class="mt-1 text-[11px] font-medium"
              [class.text-[#FFFDF9]/80]="!store.isCalmMode()"
              [class.text-[#57534E]]="store.isCalmMode()"
            >
              Duração
            </p>
          </div>
          <div>
            <p
              class="font-display text-xl leading-none capitalize"
              [class.text-[#FFFDF9]]="!store.isCalmMode()"
              [class.text-[#1C1917]]="store.isCalmMode()"
            >
              {{ difficultyLabel() }}
            </p>
            <p
              class="mt-1 text-[11px] font-medium"
              [class.text-[#FFFDF9]/80]="!store.isCalmMode()"
              [class.text-[#57534E]]="store.isCalmMode()"
            >
              Nível
            </p>
          </div>
        </div>
      </div>
    </jarvis-solar-gradient-card>
  `,
})
export class SessionIndexPanelComponent {
  protected readonly store = inject(StudySessionStore);

  protected readonly estimatedMinutes = computed(() => {
    const perQuestion = this.store.format() === 'dissertativa' ? 3 : 2;
    return this.store.questionCount() * perQuestion;
  });

  protected readonly difficultyLabel = computed(() => {
    const level = this.store.difficulty();
    if (level === 'intermediario') {
      return 'Médio';
    }
    return level === 'avancado' ? 'Avançado' : 'Base';
  });
}
