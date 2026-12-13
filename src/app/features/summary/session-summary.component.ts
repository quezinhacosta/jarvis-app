import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ArrowLeft, LucideAngularModule, RotateCcw, Sparkles } from 'lucide-angular';
import { StudySessionStore } from '../../core/state/study-session.store';
import { EditorialHeadingComponent } from '../../shared/components/editorial-heading/editorial-heading.component';
import { IntersectingGeometryComponent } from '../../shared/components/intersecting-geometry/intersecting-geometry.component';
import { SolarGradientCardComponent } from '../../shared/components/solar-gradient-card/solar-gradient-card.component';
import {
  StarBulletItem,
  StarBulletListComponent,
} from '../../shared/components/star-bullet-list/star-bullet-list.component';

@Component({
  selector: 'jarvis-session-summary',
  standalone: true,
  imports: [
    LucideAngularModule,
    SolarGradientCardComponent,
    EditorialHeadingComponent,
    IntersectingGeometryComponent,
    StarBulletListComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (store.session(); as activeSession) {
      <section class="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-8">
        <!-- Hero Summary Card with Intersecting Lens Geometry -->
        <div class="animate-editorial-enter">
          <jarvis-solar-gradient-card variant="poster" [calm]="store.isCalmMode()">
            <div class="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <jarvis-intersecting-geometry
                variant="summary"
                [calm]="store.isCalmMode()"
                class="pointer-events-none absolute -right-8 -top-6 h-56 w-80 opacity-70"
              />

              <div class="relative z-10 max-w-xl space-y-3">
                <jarvis-editorial-heading
                  eyebrow="Síntese da Sessão"
                  prefixText="Retrato do seu"
                  scriptAccent="progresso"
                  size="section"
                  [tone]="store.isCalmMode() ? 'ink' : 'solar'"
                />
                <p
                  class="text-sm leading-relaxed"
                  [class.text-[#FFFDF9]/90]="!store.isCalmMode()"
                  [class.text-[#57534E]]="store.isCalmMode()"
                >
                  Sessão concluída sobre <strong class="font-semibold">{{ activeSession.title }}</strong>.
                  Confira o mapa de domínio e os próximos focos de revisão.
                </p>
              </div>

              <div
                class="relative z-10 flex shrink-0 items-center gap-5 rounded-3xl border px-6 py-5 backdrop-blur-md"
                [class.border-[#FFFDF9]/30]="!store.isCalmMode()"
                [class.bg-[#1C1917]/18]="!store.isCalmMode()"
                [class.border-[#1C1917]/10]="store.isCalmMode()"
                [class.bg-[#FFFDF9]/78]="store.isCalmMode()"
              >
                <div class="text-center">
                  <p
                    class="font-display text-4xl leading-none sm:text-5xl"
                    [class.text-[#FFFDF9]]="!store.isCalmMode()"
                    [class.text-[#1C1917]]="store.isCalmMode()"
                  >
                    {{ store.averageScorePercent() }}%
                  </p>
                  <p
                    class="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.14em]"
                    [class.text-[#FFEA00]]="!store.isCalmMode()"
                    [class.text-[#E86A24]]="store.isCalmMode()"
                  >
                    Aproveitamento
                  </p>
                </div>

                <div
                  class="h-12 w-px"
                  [class.bg-[#FFFDF9]/25]="!store.isCalmMode()"
                  [class.bg-[#1C1917]/12]="store.isCalmMode()"
                ></div>

                <div class="text-center">
                  <p
                    class="font-display text-3xl leading-none sm:text-4xl"
                    [class.text-[#FFFDF9]]="!store.isCalmMode()"
                    [class.text-[#1C1917]]="store.isCalmMode()"
                  >
                    {{ store.correctCount() }}/{{ store.totalQuestions() }}
                  </p>
                  <p
                    class="mt-1.5 text-[11px] font-medium"
                    [class.text-[#FFFDF9]/85]="!store.isCalmMode()"
                    [class.text-[#57534E]]="store.isCalmMode()"
                  >
                    Acertos
                  </p>
                </div>
              </div>
            </div>
          </jarvis-solar-gradient-card>
        </div>

        <!-- Breakdown & Review Guidance -->
        <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
          <jarvis-solar-gradient-card variant="frosted" [calm]="store.isCalmMode()">
            <div class="space-y-4">
              <h3 class="font-display text-2xl text-[#1C1917]">Eixos Trabalhados</h3>
              <jarvis-star-bullet-list
                [items]="subtopicItems()"
                marker="sunburst"
                markerColor="#E88D2A"
                [compact]="true"
              />
            </div>
          </jarvis-solar-gradient-card>

          <jarvis-solar-gradient-card variant="diffuse" [calm]="store.isCalmMode()">
            <div class="space-y-4">
              <h3 class="font-display text-2xl text-[#1C1917]">Plano de Retenção</h3>
              <jarvis-star-bullet-list
                [items]="reviewRecommendations()"
                marker="sparkle"
                markerColor="#E88D2A"
                [compact]="true"
              />
            </div>
          </jarvis-solar-gradient-card>
        </div>

        <!-- Actions -->
        <div class="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            (click)="store.setView('quiz')"
            class="inline-flex items-center gap-2 rounded-full border border-[#1C1917]/12 bg-[#FFFDF9]/80 px-4 py-2.5 text-xs font-semibold text-[#1C1917] transition-colors hover:border-[#1C1917]/25"
          >
            <lucide-icon [img]="BackIcon" [size]="15" [strokeWidth]="2" />
            <span>Revisar questões</span>
          </button>

          <div class="flex flex-wrap items-center gap-3">
            <button
              type="button"
              (click)="store.restartCurrentSession()"
              class="inline-flex items-center gap-2 rounded-full border border-[#1C1917]/12 bg-[#FFFDF9]/85 px-4 py-2.5 text-xs font-semibold text-[#1C1917] transition-colors hover:border-[#E88D2A]/50"
            >
              <lucide-icon [img]="RestartIcon" [size]="15" [strokeWidth]="2" />
              <span>Refazer sessão</span>
            </button>

            <button
              type="button"
              (click)="store.returnToWorkspace()"
              class="solar-cta-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all"
            >
              <lucide-icon [img]="SparklesIcon" [size]="15" [strokeWidth]="2" />
              <span>Novo material de estudo</span>
            </button>
          </div>
        </div>
      </section>
    }
  `,
})
export class SessionSummaryComponent {
  protected readonly store = inject(StudySessionStore);

  protected readonly BackIcon = ArrowLeft;
  protected readonly RestartIcon = RotateCcw;
  protected readonly SparklesIcon = Sparkles;

  protected readonly subtopicItems = computed<readonly StarBulletItem[]>(() => {
    const active = this.store.session();
    if (!active) {
      return [];
    }
    return active.subtopics.map((sub) => ({
      label: sub.title,
      text: sub.summary,
      meta: sub.weightLabel,
    }));
  });

  protected readonly reviewRecommendations = computed<readonly StarBulletItem[]>(() => {
    const score = this.store.averageScorePercent();
    const answered = this.store.answeredCount();
    const total = this.store.totalQuestions();

    return [
      {
        label: 'Cobertura',
        text: `Você concluiu ${answered} de ${total} exercícios propostos nesta rodada.`,
      },
      {
        label: 'Diagnóstico Geral',
        text:
          score >= 80
            ? 'Domínio sólido dos conceitos centrais; avance para questões dissertativas em nível avançado.'
            : 'Boa base inicial; revise as explicações conceituais das questões com menor pontuação.',
      },
      {
        label: 'Janela Ideal',
        text: 'Revisitando o Índice da Sessão em 24h você consolida a memória de longo prazo.',
      },
    ];
  });
}
