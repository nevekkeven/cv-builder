import { Component, model } from '@angular/core';
import { form, FormField, FormValueControl, readonly, required } from '@angular/forms/signals';
import { TranslocoPipe } from '@jsverse/transloco';
import { DateRangeInput } from '../../../../common/components/date-range-input/date-range-input';
import { TextInput } from '../../../../common/components/input/input';
import { Education } from '../../types';

@Component({
  imports: [FormField, TextInput, DateRangeInput, TranslocoPipe],
  selector: 'app-education-edit',
  templateUrl: './education-edit.html',
})
export class EducationEdit implements FormValueControl<Education> {
  value = model<Education>({
    id: '',
    name: '',
    institutionName: '',
    place: '',
    educationPeriod: {
      start: new Date(Number.NaN),
      end: new Date(Number.NaN),
    },
  });

  educationForm = form(this.value, (path) => {
    readonly(path.id);
    required(path.name);
    required(path.institutionName);
    required(path.place);
  });
}
