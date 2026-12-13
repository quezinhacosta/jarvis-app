import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

let nextGrainFilterId = 0;

@Component({
  selector: 'jarvis-grain-overlay',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      aria-hidden="true"
      class="pointer-events-none inset-0 overflow-hidden"
      [class.fixed]="fixed()"
      [class.absolute]="!fixed()"
      [class.z-40]="fixed()"
      [class.z-10]="!fixed()"
      [style.opacity]="opacity()"
      [style.mix-blend-mode]="blendMode()"
    >
      <svg class="h-full w-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <filter [attr.id]="filterId">
          <feTurbulence
            type="fractalNoise"
            [attr.baseFrequency]="baseFrequency()"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" [attr.filter]="filterUrl()" />
      </svg>
    </div>
  `,
})
export class GrainOverlayComponent {
  readonly opacity = input<number>(0.055);
  readonly blendMode = input<'overlay' | 'multiply'>('overlay');
  readonly baseFrequency = input<number>(0.78);
  readonly fixed = input<boolean>(false);

  protected readonly filterId = `jarvis-film-grain-${++nextGrainFilterId}`;
  protected readonly filterUrl = computed(() => `url(#${this.filterId})`);
}
