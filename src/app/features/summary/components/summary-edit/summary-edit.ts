import { Component, model } from '@angular/core';
import { form, FormField, FormValueControl, readonly, required } from '@angular/forms/signals';
import { TranslocoPipe } from '@jsverse/transloco';
import { Summary } from '../../types';

@Component({
  imports: [FormField, TranslocoPipe],
  selector: 'app-summary-edit',
  styleUrl: './summary-edit.scss',
  templateUrl: './summary-edit.html',
})
export class SummaryEdit implements FormValueControl<Summary> {
  value = model<Summary>({
    id: '',
    text: '',
  });

  summaryForm = form(this.value, (path) => {
    readonly(path.id);
    required(path.text);
  });
}
