import { DateRangeDisplay } from '../../../../../../common/components/date-range-display/date-range-display';
import { Component, input } from '@angular/core';
import { Job } from '../../../../../job/types';
import { Company } from '../../../../../company/types';
import { TranslocoPipe } from '@jsverse/transloco';
import { InlineList } from '../../../../../../common/directives/inline-list';

@Component({
  imports: [TranslocoPipe, InlineList, DateRangeDisplay],
  selector: 'app-compact-work-experience-display',
  styleUrl: './compact-work-experience-display.scss',
  templateUrl: './compact-work-experience-display.html',
})
export class CompactWorkExperienceDisplay {
  job = input.required<Job>();
  company = input<Company | null>(null);
}

