import { Component, input, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { MonthRange } from '../../types/month-range';

@Component({
  selector: 'app-month-range-input',
  templateUrl: './month-range-input.html',
})
export class MonthRangeInput implements FormValueControl<MonthRange> {
  legend = input.required<string>();
  startLabel = input.required<string>();
  endLabel = input.required<string>();
  monthLabel = input.required<string>();
  yearLabel = input.required<string>();
  selectMonthLabel = input.required<string>();
  months = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];

  value = model<MonthRange>({
    start: { year: null, month: '' },
    end: { year: null, month: '' },
  });

  setMonth(endpoint: 'start' | 'end', event: Event): void {
    const month = (event.currentTarget as HTMLSelectElement).value;
    this.value.update((range) => ({
      ...range,
      [endpoint]: { ...range[endpoint], month },
    }));
  }

  setYear(endpoint: 'start' | 'end', event: Event): void {
    const yearValue = (event.currentTarget as HTMLInputElement).value;
    const year = yearValue ? Number(yearValue) : null;
    this.value.update((range) => ({
      ...range,
      [endpoint]: { ...range[endpoint], year },
    }));
  }
}
