import { Pipe, PipeTransform, inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import type { Translatable } from '../types';

@Pipe({
  name: 'localized',
  standalone: true,
  pure: false,
})
export class LocalizedPipe implements PipeTransform {
  private readonly transloco = inject(TranslocoService);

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
