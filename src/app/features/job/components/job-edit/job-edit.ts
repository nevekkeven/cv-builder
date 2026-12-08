import { Component, input, model } from '@angular/core';
import { form, FormField, FormValueControl, readonly, required } from '@angular/forms/signals';
import { TranslocoPipe } from '@jsverse/transloco';
import { MonthRangeInput } from '../../../../common/components/month-range-input/month-range-input';
import { StringListInput } from '../../../../common/components/string-list-input/string-list-input';
import { TextInput } from '../../../../common/components/input/input';
import { Company } from '../../../company/types';
import { Job } from '../../types';

@Component({
  imports: [FormField, TextInput, MonthRangeInput, StringListInput, TranslocoPipe],
  selector: 'app-job-edit',
  templateUrl: './job-edit.html',
})
export class JobEdit implements FormValueControl<Job> {
  companies = input.required<Company[]>();

  value = model<Job>({
    id: '',
    positionName: '',
    jobPeriod: {
      start: { year: null, month: '' },
      end: { year: null, month: '' },
    },
    companyId: '',
    tasks: [],
    technologies: [],
  });

  jobForm = form(this.value, (path) => {
    readonly(path.id);
    required(path.companyId);
    required(path.jobPeriod.start.year);
    required(path.jobPeriod.start.month);
    required(path.jobPeriod.end.year);
    required(path.jobPeriod.end.month);
  });
}
