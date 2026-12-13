import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { StarburstIconComponent } from '../starburst-icon/starburst-icon.component';

@Component({
  selector: 'jarvis-editorial-heading',
  standalone: true,
  imports: [StarburstIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-3">
      @if (eyebrow()) {
        <div
          class="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em]"
          [class.text-[#57534E]]="tone() === 'ink'"
          [class.text-[#FFFDF9]/90]="tone() === 'solar'"
        >
          <jarvis-starburst-icon
            variant="sparkle"
            [size]="13"
            [color]="tone() === 'solar' ? '#FFEA00' : '#E88D2A'"
          />
          <span>{{ eyebrow() }}</span>
        </div>
      }

      @switch (size()) {
        @case ('hero') {
          <h1 [class]="headingClasses()">
            {{ prefixText() }}
            <span class="font-script inline-block px-1.5 text-[1.22em] font-normal tracking-normal text-[#E86A24]"
              [class.!text-[#FFEA00]]="tone() === 'solar'"
              >{{ scriptAccent() }}</span
            >
            @if (suffixText()) {
              <span> {{ suffixText() }}</span>
            }
          </h1>
        }
        @case ('section') {
          <h2 [class]="headingClasses()">
            {{ prefixText() }}
            <span class="font-script inline-block px-1 text-[1.22em] font-normal tracking-normal text-[#E86A24]"
              [class.!text-[#FFEA00]]="tone() === 'solar'"
              >{{ scriptAccent() }}</span
            >
            @if (suffixText()) {
              <span> {{ suffixText() }}</span>
            }
          </h2>
        }
        @case ('card') {
          <h3 [class]="headingClasses()">
            {{ prefixText() }}
            <span class="font-script inline-block px-1 text-[1.2em] font-normal tracking-normal text-[#E86A24]"
              [class.!text-[#FFEA00]]="tone() === 'solar'"
              >{{ scriptAccent() }}</span
            >
            @if (suffixText()) {
              <span> {{ suffixText() }}</span>
            }
          </h3>
        }
      }

      @if (subtitle()) {
        <p
          class="max-w-xl text-sm leading-relaxed sm:text-base"
          [class.text-[#57534E]]="tone() === 'ink'"
          [class.text-[#FFFDF9]/90]="tone() === 'solar'"
        >
          {{ subtitle() }}
        </p>
      }
    </div>
  `,
})
export class EditorialHeadingComponent {
  readonly eyebrow = input<string>('');
  readonly prefixText = input.required<string>();
  readonly scriptAccent = input.required<string>();
  readonly suffixText = input<string>('');
  readonly subtitle = input<string>('');
  readonly size = input<'hero' | 'section' | 'card'>('hero');
  readonly tone = input<'ink' | 'solar'>('ink');

  protected readonly headingClasses = computed(() => {
    const sizeClass =
      this.size() === 'hero'
        ? 'text-[2.45rem] leading-[1.03] sm:text-[3.35rem] lg:text-[3.85rem]'
        : this.size() === 'section'
          ? 'text-[1.95rem] leading-[1.08] sm:text-[2.45rem]'
          : 'text-[1.45rem] leading-[1.15] sm:text-[1.75rem]';

    const toneClass =
      this.tone() === 'solar' ? 'text-[#FFFDF9] solar-text-shadow' : 'text-[#1C1917]';

    return `font-display font-normal tracking-[-0.02em] ${sizeClass} ${toneClass}`;
  });
}
