import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { StarburstIconComponent } from '../starburst-icon/starburst-icon.component';

export interface StarBulletItem {
  readonly label?: string;
  readonly text: string;
  readonly meta?: string;
}

@Component({
  selector: 'jarvis-star-bullet-list',
  standalone: true,
  imports: [StarburstIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul [class]="compact() ? 'space-y-2.5' : 'space-y-3.5'">
      @for (item of items(); track item.text + ($index)) {
        <li class="group flex items-start gap-3">
          <span class="mt-1 flex shrink-0 items-center justify-center transition-transform duration-300 group-hover:scale-110">
            <jarvis-starburst-icon
              [variant]="marker()"
              [size]="marker() === 'sunburst' ? 18 : 15"
              [color]="markerColor()"
            />
          </span>

          <div class="min-w-0 flex-1 leading-relaxed">
            @if (item.label) {
              <span
                class="font-semibold"
                [class.text-[#1C1917]]="tone() === 'ink'"
                [class.text-[#FFFDF9]]="tone() === 'solar'"
              >
                {{ item.label }}:
              </span>
            }
            <span
              class="text-sm sm:text-[15px]"
              [class.text-[#57534E]]="tone() === 'ink' && !!item.label"
              [class.text-[#1C1917]]="tone() === 'ink' && !item.label"
              [class.text-[#FFFDF9]/92]="tone() === 'solar'"
            >
              {{ item.text }}
            </span>

            @if (item.meta) {
              <span
                class="ml-2 inline-block rounded-full px-2 py-0.5 text-[11px] font-medium"
                [class.bg-[#1C1917]/6]="tone() === 'ink'"
                [class.text-[#57534E]]="tone() === 'ink'"
                [class.bg-[#FFFDF9]/18]="tone() === 'solar'"
                [class.text-[#FFFDF9]]="tone() === 'solar'"
              >
                {{ item.meta }}
              </span>
            }
          </div>
        </li>
      }
    </ul>
  `,
})
export class StarBulletListComponent {
  readonly items = input.required<readonly StarBulletItem[]>();
  readonly marker = input<'sparkle' | 'sunburst'>('sparkle');
  readonly markerColor = input<string>('#E88D2A');
  readonly tone = input<'ink' | 'solar'>('ink');
  readonly compact = input<boolean>(false);
}
