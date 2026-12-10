import { Component, inject, input } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import type { TranslatableLanguage } from '../../../../common/types';
import { Distinction } from '../../types';

@Component({
  selector: 'app-distinction-display',
  templateUrl: './distinction-display.html',
})
export class DistinctionDisplay {
  private readonly transloco = inject(TranslocoService);

  distinction = input.required<Distinction>();

  localizedName(): string {
    const name = this.distinction().name;
    const language = this.transloco.getActiveLang();
    const activeName =
      language === 'en' || language === 'fr'
        ? name[language as TranslatableLanguage]
        : undefined;

    return activeName ?? name.en ?? name.fr ?? '';
  }
}
