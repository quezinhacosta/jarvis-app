import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';
import { FileText, LucideAngularModule, UploadCloud, X } from 'lucide-angular';
import { GrainOverlayComponent } from '../../../../shared/components/grain-overlay/grain-overlay.component';
import { StarburstIconComponent } from '../../../../shared/components/starburst-icon/starburst-icon.component';

const MAX_PDF_BYTES = 25 * 1024 * 1024;

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  const kb = bytes / 1024;
  if (kb < 1024) {
    return `${kb.toFixed(0)} KB`;
  }
  return `${(kb / 1024).toFixed(1)} MB`;
}

export function validatePdfFile(file: File): string | null {
  const isPdfMime = file.type === 'application/pdf';
  const isPdfExt = file.name.toLowerCase().endsWith('.pdf');
  if (!isPdfMime && !isPdfExt) {
    return 'Envie apenas arquivos no formato PDF (.pdf).';
  }
  if (file.size > MAX_PDF_BYTES) {
    return 'O arquivo excede o limite de 25 MB.';
  }
  return null;
}

@Component({
  selector: 'jarvis-study-dropzone',
  standalone: true,
  imports: [LucideAngularModule, GrainOverlayComponent, StarburstIconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="space-y-2">
      @if (selectedFile(); as file) {
        <div
          class="relative flex items-center justify-between gap-3 overflow-hidden rounded-2xl border border-[#E88D2A]/35 bg-[#FFFDF9]/90 px-4 py-3 shadow-xs"
        >
          <div class="flex min-w-0 items-center gap-3">
            <div
              class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF6F20]/18 via-[#FFB800]/20 to-[#FF2D95]/14 text-[#E86A24]"
            >
              <lucide-icon [img]="FileTextIcon" [size]="18" [strokeWidth]="1.8" />
            </div>
            <div class="min-w-0">
              <p class="truncate text-sm font-semibold text-[#1C1917]">{{ file.name }}</p>
              <p class="flex items-center gap-1.5 text-xs text-[#57534E]">
                <jarvis-starburst-icon variant="sparkle" [size]="11" color="#E88D2A" />
                <span>PDF pronto para análise · {{ formattedSize() }}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            (click)="clearFile()"
            class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#1C1917]/10 text-[#57534E] transition-colors hover:bg-[#1C1917]/6 hover:text-[#1C1917]"
            aria-label="Remover arquivo PDF"
          >
            <lucide-icon [img]="CloseIcon" [size]="15" [strokeWidth]="2" />
          </button>
        </div>
      } @else {
        <label
          (dragenter)="onDragEnter($event)"
          (dragover)="onDragOver($event)"
          (dragleave)="onDragLeave($event)"
          (drop)="onDrop($event)"
          class="group relative flex cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border border-dashed px-5 py-6 text-center transition-all duration-300"
          [class.border-[#E86A24]]="isDragging()"
          [class.scale-[1.01]]="isDragging()"
          [class.border-[#1C1917]/18]="!isDragging()"
          [class.bg-[#EFECE6]/55]="!isDragging()"
          [class.hover:border-[#E88D2A]/65]="!isDragging()"
          [class.hover:bg-[#FFFDF9]/75]="!isDragging()"
        >
          @if (isDragging()) {
            <div
              aria-hidden="true"
              class="pointer-events-none absolute inset-0 opacity-90"
              style="
                background:
                  radial-gradient(circle at 20% 20%, rgba(255, 234, 0, 0.35), transparent 55%),
                  radial-gradient(circle at 80% 30%, rgba(255, 45, 149, 0.25), transparent 55%),
                  linear-gradient(135deg, rgba(255, 111, 32, 0.2), rgba(255, 252, 245, 0.88));
              "
            ></div>
            <jarvis-grain-overlay [opacity]="0.06" blendMode="overlay" />
          }

          <input
            type="file"
            accept=".pdf,application/pdf"
            class="sr-only"
            (change)="onFileInputChange($event)"
          />

          <div class="relative z-20 flex flex-col items-center gap-2">
            <div
              class="flex h-11 w-11 items-center justify-center rounded-full border border-[#1C1917]/10 bg-[#FFFDF9] text-[#E86A24] shadow-xs transition-transform duration-300 group-hover:-translate-y-0.5"
              [class.!bg-gradient-to-br]="isDragging()"
              [class.!from-[#FF2D95]]="isDragging()"
              [class.!to-[#FF6F20]]="isDragging()"
              [class.!text-[#FFFDF9]]="isDragging()"
            >
              <lucide-icon [img]="UploadIcon" [size]="20" [strokeWidth]="1.75" />
            </div>

            <div class="space-y-0.5">
              <p class="text-sm font-medium text-[#1C1917]">
                @if (isDragging()) {
                  Solte seu PDF sob a luz solar para extrair tópicos
                } @else {
                  Arraste um <span class="font-semibold text-[#E86A24]">PDF de estudo</span> ou clique para enviar
                }
              </p>
              <p class="text-xs text-[#57534E]">
                Apostilas, artigos científicos, slides exportados ou resumos · até 25 MB
              </p>
            </div>
          </div>
        </label>
      }

      @if (validationError()) {
        <p class="flex items-center gap-1.5 text-xs font-medium text-[#C84638]" role="alert">
          <jarvis-starburst-icon variant="sparkle" [size]="12" color="#C84638" />
          <span>{{ validationError() }}</span>
        </p>
      }
    </div>
  `,
})
export class StudyDropzoneComponent {
  readonly selectedFile = input<File | null>(null);
  readonly fileSelected = output<File | null>();

  protected readonly isDragging = signal(false);
  protected readonly validationError = signal<string | null>(null);

  protected readonly UploadIcon = UploadCloud;
  protected readonly FileTextIcon = FileText;
  protected readonly CloseIcon = X;

  protected readonly formattedSize = computed(() => {
    const file = this.selectedFile();
    return file ? formatFileSize(file.size) : '';
  });

  onDragEnter(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(true);
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    if (!this.isDragging()) {
      this.isDragging.set(true);
    }
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(false);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging.set(false);

    const file = event.dataTransfer?.files?.[0] ?? null;
    if (file) {
      this.handleFile(file);
    }
  }

  onFileInputChange(event: Event): void {
    const inputEl = event.target as HTMLInputElement;
    const file = inputEl.files?.[0] ?? null;
    if (file) {
      this.handleFile(file);
    }
    inputEl.value = '';
  }

  clearFile(): void {
    this.validationError.set(null);
    this.fileSelected.emit(null);
  }

  private handleFile(file: File): void {
    const error = validatePdfFile(file);
    if (error) {
      this.validationError.set(error);
      return;
    }
    this.validationError.set(null);
    this.fileSelected.emit(file);
  }
}
