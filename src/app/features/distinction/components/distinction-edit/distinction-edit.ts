import { Component, model } from '@angular/core';
import { form, FormField, FormValueControl, readonly, required } from '@angular/forms/signals';
import { TranslocoPipe } from '@jsverse/transloco';
import { TranslatableInputs } from '../../../../common/components/translatable-inputs/translatable-inputs';
import type { TranslatableLanguage } from '../../../../common/types';
import { Distinction } from '../../types';

@Component({
  imports: [FormField, TranslatableInputs, TranslocoPipe],
  selector: 'app-distinction-edit',
  templateUrl: './distinction-edit.html',
})
export class DistinctionEdit implements FormValueControl<Distinction> {
  readonly languages: TranslatableLanguage[] = ['en', 'fr'];

  value = model<Distinction>({
    id: '',
    name: {},
    date: '',
  });

  distinctionForm = form(this.value, (path) => {
    readonly(path.id);
    required(path.date);
  });
}
