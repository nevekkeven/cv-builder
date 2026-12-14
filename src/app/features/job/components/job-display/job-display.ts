import { Component, input } from '@angular/core';
import { CompanyDisplay } from '../../../company/components/company-display/company-display';
import { Company } from '../../../company/types';
import { Job } from '../../types';
import { TranslocoPipe } from '@jsverse/transloco';
import { LocalizedDatePipe } from '../../../../common/pipes/localized-date.pipe';

@Component({
  imports: [CompanyDisplay, TranslocoPipe, LocalizedDatePipe],
  selector: 'app-job-display',
  templateUrl: './job-display.html',
})
export class JobDisplay {
  job = input.required<Job>();
  company = input<Company | null>(null);
}
