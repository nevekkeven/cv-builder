import { Component, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { JobDisplay } from '../job-display/job-display';
import { JobEdit } from '../job-edit/job-edit';
import { Job } from '../../types';
import { Company } from '../../../company/types';
import { isValidMonthRange } from '../../../../common/types/month-range';

@Component({
  imports: [JobDisplay, JobEdit, TranslocoPipe],
  selector: 'app-job-list',
  templateUrl: './job-list.html',
})
export class JobList {
  jobs = input.required<Job[]>();
  companies = input.required<Company[]>();
  editingJob = input<Job | null>(null);
  creatingJob = input(false);
  createRequested = output<void>();
  editRequested = output<Job>();
  draftChange = output<Job>();
  saveRequested = output<Job>();
  cancelRequested = output<void>();

  companyFor(job: Job): Company | null {
    return this.companies().find((company) => company.id === job.companyId) ?? null;
  }

  canSave(job: Job): boolean {
    return Boolean(job.companyId && isValidMonthRange(job.jobPeriod));
  }
}
