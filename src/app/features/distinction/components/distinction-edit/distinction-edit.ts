import { Component, model } from '@angular/core';
import { form, FormField, FormValueControl, readonly, required } from '@angular/forms/signals';
import { TranslocoPipe } from '@jsverse/transloco';
import { TextInput } from '../../../../common/components/input/input';
import { Distinction } from '../../types';

@Component({
  imports: [FormField, TextInput, TranslocoPipe],
  selector: 'app-distinction-edit',
  templateUrl: './distinction-edit.html',
})
export class DistinctionEdit implements FormValueControl<Distinction> {
  value = model<Distinction>({
    id: '',
    name: '',
    date: '',
  });

  distinctionForm = form(this.value, (path) => {
    readonly(path.id);
    required(path.name);
    required(path.date);
  });
}
