import { ChangeDetectorRef, DestroyRef, Pipe, PipeTransform, inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { Translatable } from '../types';

@Pipe({
  name: 'localized',
  standalone: true,
  pure: false,
})
export class LocalizedPipe implements PipeTransform {
  private readonly transloco = inject(TranslocoService);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.transloco.langChanges$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.changeDetector.markForCheck());
  }

  transform(value: Translatable | string | null | undefined): string {
    if (typeof value === 'string') {
      return value;
    }
    if (!value) {
      return '';
    }

    const language = this.transloco.getActiveLang();
    const activeValue = language === 'en' || language === 'fr' ? value[language] : undefined;
    return activeValue ?? value.en ?? value.fr ?? '';
  }
}
