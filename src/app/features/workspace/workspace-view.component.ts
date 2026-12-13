import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ArrowRight, LucideAngularModule, Sparkles } from 'lucide-angular';
import { DifficultyLevel, PracticeFormat } from '../../core/models/study.models';
import { StudySessionStore } from '../../core/state/study-session.store';
import { EditorialHeadingComponent } from '../../shared/components/editorial-heading/editorial-heading.component';
import { GrainOverlayComponent } from '../../shared/components/grain-overlay/grain-overlay.component';
import { LoadingSkeletonComponent } from '../../shared/components/loading-skeleton/loading-skeleton.component';
import { SolarGradientCardComponent } from '../../shared/components/solar-gradient-card/solar-gradient-card.component';
import { StarburstIconComponent } from '../../shared/components/starburst-icon/starburst-icon.component';
import { SessionIndexPanelComponent } from './components/session-index-panel/session-index-panel.component';
import { StudyDropzoneComponent } from './components/study-dropzone/study-dropzone.component';

interface OptionChip<T extends string> {
  readonly value: T;
  readonly label: string;
  readonly hint?: string;
}

@Component({
  selector: 'jarvis-workspace-view',
  standalone: true,
  imports: [
    LucideAngularModule,
    EditorialHeadingComponent,
    SolarGradientCardComponent,
    StudyDropzoneComponent,
    SessionIndexPanelComponent,
    LoadingSkeletonComponent,
    GrainOverlayComponent,
    StarburstIconComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="mx-auto max-w-7xl px-4 py-8 sm:px-8 sm:py-12">
      <div class="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.18fr_0.82fr] lg:gap-10">
        <!-- Left Side: Editorial & Unified Study Input -->
        <div class="animate-editorial-enter space-y-7">
          <jarvis-editorial-heading
            eyebrow="Estúdio de Aprendizagem"
            prefixText="Transforme qualquer material em"
            scriptAccent="domínio"
            suffixText="real"
            subtitle="Insira um tema, cole suas anotações ou envie um PDF. O Jarvis destila a essência do conteúdo em questões progressivas com feedback conceitual."
            size="hero"
          />

          <!-- Quick Topic Presets -->
          <div class="flex flex-wrap items-center gap-2">
            <span class="mr-1 text-xs font-medium text-[#57534E]">Sugestões:</span>
            @for (preset of topicPresets; track preset) {
              <button
                type="button"
                (click)="store.setTopicText(preset)"
                class="inline-flex items-center gap-1.5 rounded-full border border-[#1C1917]/10 bg-[#FFFDF9]/75 px-3 py-1 text-xs font-medium text-[#57534E] transition-all hover:border-[#E88D2A]/50 hover:bg-[#FFFDF9] hover:text-[#1C1917]"
              >
                <jarvis-starburst-icon variant="sparkle" [size]="10" color="#E88D2A" />
                <span>{{ preset }}</span>
              </button>
            }
          </div>

          @if (store.isGenerating()) {
            <jarvis-loading-skeleton mode="session" />
          } @else {
            <jarvis-solar-gradient-card variant="frosted" [calm]="store.isCalmMode()">
              <form
                (submit)="onSubmit($event)"
                class="space-y-6"
                aria-label="Configuração da sessão de estudo"
              >
                <!-- Topic & Notes Input -->
                <div class="space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <label for="study-topic-input" class="text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                      Tema ou Anotações de Estudo
                    </label>
                    @if (store.topicText()) {
                      <button
                        type="button"
                        (click)="store.setTopicText('')"
                        class="text-xs font-medium text-[#57534E] underline-offset-2 hover:text-[#1C1917] hover:underline"
                      >
                        Limpar texto
                      </button>
                    }
                  </div>

                  <textarea
                    id="study-topic-input"
                    rows="4"
                    [value]="store.topicText()"
                    (input)="onTopicInput($event)"
                    placeholder="Ex: Termodinâmica e Segunda Lei, Arquitetura Hexagonal no Backend, ou cole um resumo da aula..."
                    class="w-full resize-y rounded-2xl border border-[#1C1917]/12 bg-[#FFFDF9]/85 px-4 py-3.5 text-sm leading-relaxed text-[#1C1917] placeholder:text-[#57534E]/60 transition-all focus:border-[#E88D2A] focus:bg-[#FFFDF9] focus:outline-none focus:ring-4 focus:ring-[#FFB800]/18"
                  ></textarea>
                </div>

                <!-- PDF Upload Dropzone -->
                <div class="space-y-2">
                  <span class="block text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                    Material de Apoio (PDF Opcional)
                  </span>
                  <jarvis-study-dropzone
                    [selectedFile]="store.pdfFile()"
                    (fileSelected)="store.setPdfFile($event)"
                  />
                </div>

                <!-- Difficulty & Practice Format Selectors -->
                <div class="grid grid-cols-1 gap-5 pt-1 sm:grid-cols-2">
                  <div class="space-y-2.5">
                    <span class="block text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                      Nível de Dificuldade
                    </span>
                    <div class="flex flex-wrap gap-2">
                      @for (item of difficulties; track item.value) {
                        <button
                          type="button"
                          (click)="store.setDifficulty(item.value)"
                          [class]="
                            store.difficulty() === item.value
                              ? 'editorial-border-gradient text-[#1C1917] font-semibold shadow-xs'
                              : 'border border-[#1C1917]/12 bg-[#FFFDF9]/65 text-[#57534E] hover:border-[#1C1917]/25 hover:text-[#1C1917]'
                          "
                          class="rounded-full px-3.5 py-1.5 text-xs transition-all duration-200"
                        >
                          {{ item.label }}
                        </button>
                      }
                    </div>
                  </div>

                  <div class="space-y-2.5">
                    <span class="block text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                      Quantidade de Questões
                    </span>
                    <div class="flex items-center gap-2">
                      @for (count of questionCounts; track count) {
                        <button
                          type="button"
                          (click)="store.setQuestionCount(count)"
                          [class]="
                            store.questionCount() === count
                              ? 'editorial-border-gradient text-[#1C1917] font-semibold shadow-xs'
                              : 'border border-[#1C1917]/12 bg-[#FFFDF9]/65 text-[#57534E] hover:border-[#1C1917]/25 hover:text-[#1C1917]'
                          "
                          class="flex h-9 w-11 items-center justify-center rounded-full text-xs transition-all duration-200"
                        >
                          {{ count }}
                        </button>
                      }
                    </div>
                  </div>
                </div>

                <!-- Practice Format Cards -->
                <div class="space-y-2.5">
                  <span class="block text-xs font-semibold uppercase tracking-[0.16em] text-[#57534E]">
                    Formato de Treino
                  </span>
                  <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    @for (fmt of formats; track fmt.value) {
                      <button
                        type="button"
                        (click)="store.setFormat(fmt.value)"
                        [class]="
                          store.format() === fmt.value
                            ? 'editorial-border-gradient shadow-xs'
                            : 'border border-[#1C1917]/10 bg-[#FFFDF9]/65 hover:border-[#1C1917]/22'
                        "
                        class="flex flex-col items-start rounded-2xl px-3.5 py-3 text-left transition-all duration-200"
                      >
                        <span class="flex items-center gap-1.5 text-xs font-semibold text-[#1C1917]">
                          @if (store.format() === fmt.value) {
                            <jarvis-starburst-icon variant="sparkle" [size]="11" color="#E86A24" />
                          }
                          {{ fmt.label }}
                        </span>
                        <span class="mt-0.5 text-[11px] leading-snug text-[#57534E]">
                          {{ fmt.hint }}
                        </span>
                      </button>
                    }
                  </div>
                </div>

                @if (store.errorMessage(); as err) {
                  <p class="rounded-xl border border-[#FF6B5B]/35 bg-[#FF6B5B]/10 px-3.5 py-2.5 text-xs font-medium text-[#A6382B]" role="alert">
                    {{ err }}
                  </p>
                }

                <!-- Animated Solar Mesh CTA -->
                <div class="pt-1">
                  <button
                    type="submit"
                    [disabled]="!store.canGenerate()"
                    class="solar-cta-gradient group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl px-6 py-4 text-sm font-semibold tracking-wide transition-all duration-300 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <jarvis-grain-overlay [opacity]="0.065" blendMode="overlay" />
                    <span class="relative z-20 flex items-center gap-2.5">
                      <lucide-icon [img]="SparklesIcon" [size]="17" [strokeWidth]="2" />
                      <span>Gerar Sessão de Estudos</span>
                      <lucide-icon
                        [img]="ArrowRightIcon"
                        [size]="16"
                        [strokeWidth]="2"
                        class="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </button>
                </div>
              </form>
            </jarvis-solar-gradient-card>
          }
        </div>

        <!-- Right Side: Atmospheric Editorial Poster Card -->
        <div class="animate-editorial-enter lg:sticky lg:top-24" style="animation-delay: 90ms">
          <jarvis-session-index-panel />
        </div>
      </div>
    </section>
  `,
})
export class WorkspaceViewComponent {
  protected readonly store = inject(StudySessionStore);

  protected readonly SparklesIcon = Sparkles;
  protected readonly ArrowRightIcon = ArrowRight;

  protected readonly topicPresets = [
    'Neuroplasticidade e Memória',
    'Arquitetura Limpa em APIs',
    'Macroeconomia e Taxa de Juros',
  ] as const;

  protected readonly difficulties: readonly OptionChip<DifficultyLevel>[] = [
    { value: 'iniciante', label: 'Iniciante' },
    { value: 'intermediario', label: 'Intermediário' },
    { value: 'avancado', label: 'Avançado' },
  ];

  protected readonly formats: readonly OptionChip<PracticeFormat>[] = [
    { value: 'multipla_escolha', label: 'Múltipla Escolha', hint: 'Precisão conceitual' },
    { value: 'dissertativa', label: 'Dissertativas IA', hint: 'Raciocínio aberto' },
    { value: 'simulado_rapido', label: 'Simulado Rápido', hint: 'Misto dinâmico' },
  ];

  protected readonly questionCounts = [3, 5, 8, 10] as const;

  onTopicInput(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;
    this.store.setTopicText(textarea.value);
  }

  onSubmit(event: Event): void {
    event.preventDefault();
    this.store.generateSession();
  }
}
