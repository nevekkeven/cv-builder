import { Component, input } from '@angular/core';
import { DateRange } from '../../types/date-range';
import { LocalizedDatePipe } from '../../pipes/localized-date.pipe';

@Component({
  selector: 'app-date-range-display',
  imports: [LocalizedDatePipe],
  templateUrl: './date-range-display.html',
})
export class DateRangeDisplay {
  range = input.required<DateRange>();
  format = input<string>();
}
