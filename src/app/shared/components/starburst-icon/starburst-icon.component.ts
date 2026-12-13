import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

function buildSunburstPoints(rays: number, outerRadius: number, innerRadius: number): string {
  const center = 50;
  const vertices: string[] = [];
  const totalSteps = rays * 2;

  for (let index = 0; index < totalSteps; index++) {
    const angle = (index * Math.PI) / rays - Math.PI / 2;
    const radius = index % 2 === 0 ? outerRadius : innerRadius;
    const x = (center + radius * Math.cos(angle)).toFixed(2);
    const y = (center + radius * Math.sin(angle)).toFixed(2);
    vertices.push(`${x},${y}`);
  }

  return vertices.join(' ');
}

const SIXTEEN_POINT_SUNBURST = buildSunburstPoints(16, 48, 17);

@Component({
  selector: 'jarvis-starburst-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      aria-hidden="true"
      viewBox="0 0 100 100"
      [attr.width]="size()"
      [attr.height]="size()"
      [style.color]="color()"
      class="inline-block shrink-0 transition-transform duration-500"
      [class.animate-spin-slow]="spin()"
    >
      @if (variant() === 'sparkle') {
        <path
          d="M50 4 C53 33, 67 47, 96 50 C67 53, 53 67, 50 96 C47 67, 33 53, 4 50 C33 47, 47 33, 50 4 Z"
          fill="currentColor"
        />
      } @else {
        <polygon [attr.points]="sunburstPoints()" fill="currentColor" />
      }
    </svg>
  `,
  styles: `
    @keyframes jarvisSpinSlow {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }

    .animate-spin-slow {
      animation: jarvisSpinSlow 24s linear infinite;
    }
  `,
})
export class StarburstIconComponent {
  readonly variant = input<'sparkle' | 'sunburst'>('sparkle');
  readonly size = input<number>(18);
  readonly color = input<string>('#E88D2A');
  readonly spin = input<boolean>(false);

  protected readonly sunburstPoints = computed(() => SIXTEEN_POINT_SUNBURST);
}
