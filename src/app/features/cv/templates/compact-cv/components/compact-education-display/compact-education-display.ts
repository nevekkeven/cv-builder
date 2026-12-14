import { Component, input } from '@angular/core';
import { Education } from '../../../../../education/types';
import { DateRangeDisplay } from '../../../../../../common/components/date-range-display/date-range-display';
import { InlineList } from '../../../../../../common/directives/inline-list';

@Component({
  imports: [DateRangeDisplay, InlineList],
  selector: 'app-compact-education-display',
  styleUrl: './compact-education-display.scss',
  templateUrl: './compact-education-display.html',
})
export class CompactEducationDisplay {
  education = input.required<Education>();
}
