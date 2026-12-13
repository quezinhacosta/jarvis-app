import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

let nextGeometryId = 0;

@Component({
  selector: 'jarvis-intersecting-geometry',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div aria-hidden="true" class="pointer-events-none select-none overflow-hidden">
      <svg
        [attr.viewBox]="variant() === 'hero' ? '0 0 420 420' : '0 0 360 220'"
        class="h-full w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient [attr.id]="lensWarmId" cx="35%" cy="35%" r="75%">
            <stop offset="0%" [attr.stop-color]="calm() ? '#FFFDF9' : '#FFEA00'" stop-opacity="0.92" />
            <stop offset="52%" [attr.stop-color]="calm() ? '#B8D8E8' : '#FF6F20'" stop-opacity="0.72" />
            <stop offset="100%" [attr.stop-color]="calm() ? '#D9E8C4' : '#FF2D95'" stop-opacity="0.28" />
          </radialGradient>

          <linearGradient [attr.id]="lensPearlId" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFFDF9" stop-opacity="0.88" />
            <stop offset="55%" [attr.stop-color]="calm() ? '#E7F1F6' : '#FFB800'" stop-opacity="0.46" />
            <stop offset="100%" [attr.stop-color]="calm() ? '#D9E8C4' : '#E86A24'" stop-opacity="0.18" />
          </linearGradient>

          <linearGradient [attr.id]="ringStrokeId" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFFDF9" stop-opacity="0.46" />
            <stop offset="100%" stop-color="#1C1917" stop-opacity="0.12" />
          </linearGradient>
        </defs>

        @if (variant() === 'hero') {
          <!-- Concentric editorial rings -->
          <g [attr.stroke]="ringStrokeUrl()" stroke-width="1">
            <circle cx="210" cy="210" r="96" stroke-dasharray="3 5" />
            <circle cx="210" cy="210" r="138" />
            <circle cx="210" cy="210" r="182" stroke-opacity="0.65" />
          </g>

          <!-- Intersecting hourglass / overlapping lenses -->
          <path
            d="M84 114 C146 114, 210 156, 210 210 C210 156, 274 114, 336 114 C336 176, 294 210, 210 210 C294 210, 336 244, 336 306 C274 306, 210 264, 210 210 C210 264, 146 306, 84 306 C84 244, 126 210, 210 210 C126 210, 84 176, 84 114 Z"
            [attr.fill]="lensWarmUrl()"
            fill-opacity="0.62"
          />

          <ellipse
            cx="176"
            cy="210"
            rx="102"
            ry="68"
            transform="rotate(-24 176 210)"
            [attr.fill]="lensPearlUrl()"
            stroke="rgba(255, 253, 249, 0.55)"
            stroke-width="1"
          />

          <ellipse
            cx="244"
            cy="210"
            rx="102"
            ry="68"
            transform="rotate(24 244 210)"
            [attr.fill]="lensWarmUrl()"
            fill-opacity="0.48"
            stroke="rgba(255, 253, 249, 0.45)"
            stroke-width="1"
          />
        } @else {
          <!-- Summary compact concentric rings & twin intersecting lenses -->
          <g [attr.stroke]="ringStrokeUrl()" stroke-width="1">
            <circle cx="180" cy="110" r="56" />
            <circle cx="180" cy="110" r="88" stroke-dasharray="2 4" />
            <circle cx="180" cy="110" r="120" stroke-opacity="0.55" />
          </g>

          <path
            d="M110 42 C154 42, 180 78, 180 110 C180 78, 206 42, 250 42 C250 86, 214 110, 180 110 C214 110, 250 134, 250 178 C206 178, 180 142, 180 110 C180 142, 154 178, 110 178 C110 134, 146 110, 180 110 C146 110, 110 86, 110 42 Z"
            [attr.fill]="lensWarmUrl()"
            fill-opacity="0.55"
          />
          <circle
            cx="154"
            cy="110"
            r="52"
            [attr.fill]="lensPearlUrl()"
            fill-opacity="0.6"
            stroke="rgba(255, 253, 249, 0.5)"
            stroke-width="1"
          />
          <circle
            cx="206"
            cy="110"
            r="52"
            [attr.fill]="lensWarmUrl()"
            fill-opacity="0.38"
            stroke="rgba(255, 253, 249, 0.4)"
            stroke-width="1"
          />
        }
      </svg>
    </div>
  `,
})
export class IntersectingGeometryComponent {
  readonly variant = input<'hero' | 'summary'>('hero');
  readonly calm = input<boolean>(false);

  private readonly uid = ++nextGeometryId;
  protected readonly lensWarmId = `jarvis-lens-warm-${this.uid}`;
  protected readonly lensPearlId = `jarvis-lens-pearl-${this.uid}`;
  protected readonly ringStrokeId = `jarvis-ring-stroke-${this.uid}`;

  protected readonly lensWarmUrl = computed(() => `url(#${this.lensWarmId})`);
  protected readonly lensPearlUrl = computed(() => `url(#${this.lensPearlId})`);
  protected readonly ringStrokeUrl = computed(() => `url(#${this.ringStrokeId})`);
}
