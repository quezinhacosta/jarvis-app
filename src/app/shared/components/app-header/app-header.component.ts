import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CloudSun, LucideAngularModule, Sun } from 'lucide-angular';
import { StudySessionStore } from '../../../core/state/study-session.store';
import { StarburstIconComponent } from '../starburst-icon/starburst-icon.component';

@Component({
  selector: 'jarvis-app-header',
  standalone: true,
  imports: [LucideAngularModule, StarburstIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="sticky top-0 z-30 w-full border-b border-[#1C1917]/8 bg-[#F7F3EB]/80 backdrop-blur-md">
      <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        <!-- Typographic Logo -->
        <button
          type="button"
          (click)="store.returnToWorkspace()"
          class="group flex items-baseline gap-1.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E88D2A]/60 rounded-lg px-1 -ml-1"
          aria-label="Jarvis IA — Voltar ao workspace"
        >
          <jarvis-starburst-icon
            variant="sunburst"
            [size]="18"
            [color]="store.isCalmMode() ? '#57534E' : '#E86A24'"
            class="self-center mr-1 transition-transform duration-500 group-hover:rotate-45"
          />
          <span class="font-display text-2xl tracking-[-0.02em] text-[#1C1917] sm:text-[1.7rem]">
            Jarvis
          </span>
          <span class="font-script text-[1.65rem] leading-none text-[#E86A24] sm:text-[1.85rem]">
            IA
          </span>
        </button>

        <!-- Session Indicator & Focus Mode Toggle -->
        <div class="flex items-center gap-2.5 sm:gap-3.5">
          @if (store.session(); as activeSession) {
            <button
              type="button"
              (click)="
                store.activeView() === 'workspace'
                  ? store.setView('quiz')
                  : store.returnToWorkspace()
              "
              class="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#1C1917]/10 bg-[#FFFDF9]/80 px-3.5 py-1.5 text-xs font-medium text-[#1C1917] shadow-xs transition-all hover:border-[#E88D2A]/45 hover:bg-[#FFFDF9]"
              [title]="
                store.activeView() === 'workspace'
                  ? 'Retomar sessão ativa'
                  : 'Sessão de estudo em andamento'
              "
            >
              <span class="relative flex h-2 w-2">
                <span
                  class="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                  [class.bg-[#FF6F20]]="!store.isCalmMode()"
                  [class.bg-[#6E9BB3]]="store.isCalmMode()"
                ></span>
                <span
                  class="relative inline-flex h-2 w-2 rounded-full"
                  [class.bg-[#E86A24]]="!store.isCalmMode()"
                  [class.bg-[#5788A3]]="store.isCalmMode()"
                ></span>
              </span>
              <span class="max-w-[180px] truncate">{{ activeSession.title }}</span>
              <span class="text-[#57534E]">
                · {{ store.answeredCount() }}/{{ store.totalQuestions() }}
              </span>
            </button>
          }

          <button
            type="button"
            (click)="store.toggleFocusMode()"
            class="inline-flex items-center gap-2 rounded-full border border-[#1C1917]/10 bg-[#FFFDF9]/75 px-3 py-1.5 text-xs font-medium text-[#57534E] transition-all duration-300 hover:border-[#1C1917]/20 hover:text-[#1C1917] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E88D2A]/60"
            [attr.aria-pressed]="store.isCalmMode()"
            title="Alternar atmosfera entre Luz Solar Intensa e Papel Creme Calmo"
          >
            @if (store.isCalmMode()) {
              <lucide-icon [img]="CloudSunIcon" [size]="15" [strokeWidth]="1.8" class="text-[#4B7A94]" />
              <span class="hidden md:inline">Papel Creme Calmo</span>
              <span class="md:hidden">Calmo</span>
            } @else {
              <lucide-icon [img]="SunIcon" [size]="15" [strokeWidth]="1.8" class="text-[#E86A24]" />
              <span class="hidden md:inline">Luz Solar Intensa</span>
              <span class="md:hidden">Solar</span>
            }
          </button>
        </div>
      </div>
    </header>
  `,
})
export class AppHeaderComponent {
  protected readonly store = inject(StudySessionStore);
  protected readonly SunIcon = Sun;
  protected readonly CloudSunIcon = CloudSun;
}
