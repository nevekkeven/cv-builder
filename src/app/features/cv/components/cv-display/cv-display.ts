import { Component, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { Company } from '../../../company/types';
import { JobDisplay } from '../../../job/components/job-display/job-display';
import { Job } from '../../../job/types';
import { Cv } from '../../types';

@Component({
  imports: [JobDisplay, TranslocoPipe],
  selector: 'app-cv-display',
  templateUrl: './cv-display.html',
})
export class CvDisplay {
  cv = input.required<Cv>();
  jobs = input.required<Job[]>();
  companies = input.required<Company[]>();

  companyFor(job: Job): Company | null {
    return this.companies().find((company) => company.id === job.companyId) ?? null;
  }
}
