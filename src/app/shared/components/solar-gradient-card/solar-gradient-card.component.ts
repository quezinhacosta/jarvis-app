import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { GrainOverlayComponent } from '../grain-overlay/grain-overlay.component';

@Component({
  selector: 'jarvis-solar-gradient-card',
  standalone: true,
  imports: [GrainOverlayComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="containerClasses()">
      @if (variant() === 'poster') {
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 transition-opacity duration-700"
          [class.opacity-100]="!calm()"
          [class.opacity-0]="calm()"
          style="
            background:
              radial-gradient(circle at 18% 15%, rgba(255, 234, 0, 0.88) 0%, transparent 48%),
              radial-gradient(circle at 86% 22%, rgba(255, 45, 149, 0.86) 0%, transparent 52%),
              radial-gradient(circle at 62% 84%, rgba(255, 111, 32, 0.92) 0%, transparent 58%),
              linear-gradient(142deg, #E86A24 0%, #FF6F20 42%, #FF2D95 100%);
          "
        ></div>

        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-0 transition-opacity duration-700"
          [class.opacity-100]="calm()"
          [class.opacity-0]="!calm()"
          style="
            background:
              radial-gradient(circle at 20% 20%, rgba(255, 253, 249, 0.82) 0%, transparent 50%),
              radial-gradient(circle at 82% 28%, rgba(184, 216, 232, 0.95) 0%, transparent 54%),
              radial-gradient(circle at 52% 88%, rgba(217, 232, 196, 0.92) 0%, transparent 60%),
              linear-gradient(148deg, #EFECE6 0%, #D4E4EC 52%, #DFEAD0 100%);
          "
        ></div>
      } @else if (variant() === 'diffuse') {
        <div
          aria-hidden="true"
          class="pointer-events-none absolute inset-0"
          style="
            background:
              radial-gradient(circle at 12% 18%, rgba(255, 107, 91, 0.24) 0%, transparent 52%),
              radial-gradient(circle at 88% 15%, rgba(255, 184, 0, 0.22) 0%, transparent 48%),
              radial-gradient(circle at 68% 92%, rgba(255, 111, 32, 0.14) 0%, transparent 54%),
              linear-gradient(160deg, rgba(255, 252, 245, 0.92) 0%, rgba(247, 243, 235, 0.96) 100%);
          "
        ></div>
      }

      <jarvis-grain-overlay
        [opacity]="variant() === 'poster' ? 0.065 : 0.045"
        [blendMode]="variant() === 'poster' ? 'overlay' : 'multiply'"
      />

      <div class="relative z-20 h-full">
        <ng-content />
      </div>
    </div>
  `,
})
export class SolarGradientCardComponent {
  readonly variant = input<'poster' | 'frosted' | 'diffuse'>('frosted');
  readonly calm = input<boolean>(false);
  readonly padded = input<boolean>(true);

  protected readonly containerClasses = computed(() => {
    const base = 'relative overflow-hidden rounded-[28px] transition-all duration-500';
    const padding = this.padded() ? 'p-6 sm:p-8' : '';

    if (this.variant() === 'poster') {
      const border = this.calm()
        ? 'border border-[#1C1917]/10 shadow-[0_24px_60px_-24px_rgba(28,25,23,0.16)]'
        : 'border border-[#FFFDF9]/30 shadow-[0_28px_70px_-24px_rgba(232,106,36,0.45)]';
      return `${base} ${padding} ${border}`;
    }

    if (this.variant() === 'diffuse') {
      return `${base} ${padding} border border-[#E88D2A]/25 shadow-[0_18px_48px_-22px_rgba(232,106,36,0.22)]`;
    }

    return `${base} ${padding} editorial-glass shadow-[0_20px_50px_-26px_rgba(28,25,23,0.12)]`;
  });
}
