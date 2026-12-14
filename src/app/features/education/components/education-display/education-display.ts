import { Component, input } from '@angular/core';
import { Education } from '../../types';
import { DateRangeDisplay } from '../../../../common/components/date-range-display/date-range-display';

@Component({
  imports: [DateRangeDisplay],
  selector: 'app-education-display',
  templateUrl: './education-display.html',
})
export class EducationDisplay {
  education = input.required<Education>();
}
