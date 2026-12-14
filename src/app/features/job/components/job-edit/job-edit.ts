import { Component, input, model } from '@angular/core';
import { form, FormField, FormValueControl, readonly, required } from '@angular/forms/signals';
import { TranslocoPipe } from '@jsverse/transloco';
import { DateRangeInput } from '../../../../common/components/date-range-input/date-range-input';
import { StringListInput } from '../../../../common/components/string-list-input/string-list-input';
import { TextInput } from '../../../../common/components/input/input';
import { Company } from '../../../company/types';
import { Job } from '../../types';

@Component({
  imports: [FormField, TextInput, DateRangeInput, StringListInput, TranslocoPipe],
  selector: 'app-job-edit',
  templateUrl: './job-edit.html',
})
export class JobEdit implements FormValueControl<Job> {
  companies = input.required<Company[]>();

  value = model<Job>({
    id: '',
    positionName: '',
    jobPeriod: {
      start: new Date(Number.NaN),
      end: new Date(Number.NaN),
    },
    companyId: '',
    tasks: [],
    technologies: [],
  });

  jobForm = form(this.value, (path) => {
    readonly(path.id);
    required(path.companyId);
  });
}
