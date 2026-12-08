import { Component, model } from '@angular/core';
import { form, FormField, FormValueControl, readonly, required } from '@angular/forms/signals';
import { TranslocoPipe } from '@jsverse/transloco';
import { MonthRangeInput } from '../../../../common/components/month-range-input/month-range-input';
import { TextInput } from '../../../../common/components/input/input';
import { Education } from '../../types';

@Component({
  imports: [FormField, TextInput, MonthRangeInput, TranslocoPipe],
  selector: 'app-education-edit',
  templateUrl: './education-edit.html',
})
export class EducationEdit implements FormValueControl<Education> {
  value = model<Education>({
    id: '',
    name: '',
    place: '',
    educationPeriod: {
      start: { year: null, month: '' },
      end: { year: null, month: '' },
    },
  });

  educationForm = form(this.value, (path) => {
    readonly(path.id);
    required(path.name);
    required(path.place);
    required(path.educationPeriod.start.year);
    required(path.educationPeriod.start.month);
    required(path.educationPeriod.end.year);
    required(path.educationPeriod.end.month);
  });
}
