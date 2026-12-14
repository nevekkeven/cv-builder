import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { DateRange } from '../../types/date-range';

@Component({
  selector: 'app-date-range-display',
  imports: [DatePipe],
  templateUrl: './date-range-display.html',
})
export class DateRangeDisplay {
  range = input.required<DateRange>();
  format = input<string>();
}
