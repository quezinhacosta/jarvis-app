import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { StarburstIconComponent } from '../starburst-icon/starburst-icon.component';

@Component({
  selector: 'jarvis-loading-skeleton',
  standalone: true,
  imports: [StarburstIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="animate-editorial-enter rounded-[26px] border border-[#1C1917]/8 bg-[#FFFDF9]/82 p-6 sm:p-8 shadow-xs"
      role="status"
      aria-live="polite"
    >
      <div class="mb-5 flex items-center gap-2.5 text-sm font-medium text-[#57534E]">
        <jarvis-starburst-icon variant="sunburst" [size]="18" color="#E88D2A" [spin]="true" />
        <span>
          {{
            mode() === 'session'
              ? 'Destilando tópicos e estruturando seus exercícios editoriais...'
              : 'Avaliando seu raciocínio conceitual...'
          }}
        </span>
      </div>

      @if (mode() === 'session') {
        <div class="space-y-4">
          <div class="editorial-shimmer h-7 w-2/3 rounded-xl"></div>
          <div class="editorial-shimmer h-4 w-full rounded-lg"></div>
          <div class="editorial-shimmer h-4 w-5/6 rounded-lg"></div>

          <div class="grid grid-cols-1 gap-3 pt-3 sm:grid-cols-3">
            <div class="editorial-shimmer h-24 rounded-2xl"></div>
            <div class="editorial-shimmer h-24 rounded-2xl"></div>
            <div class="editorial-shimmer h-24 rounded-2xl"></div>
          </div>
        </div>
      } @else {
        <div class="space-y-3">
          <div class="editorial-shimmer h-5 w-1/3 rounded-lg"></div>
          <div class="editorial-shimmer h-4 w-full rounded-lg"></div>
          <div class="editorial-shimmer h-4 w-4/5 rounded-lg"></div>
        </div>
      }
    </div>
  `,
})
export class LoadingSkeletonComponent {
  readonly mode = input<'session' | 'evaluation'>('session');
}
