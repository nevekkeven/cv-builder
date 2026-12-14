import { Component, input, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { DateRange, monthDate } from '../../types/date-range';

@Component({
  selector: 'app-date-range-input',
  templateUrl: './date-range-input.html',
})
export class DateRangeInput implements FormValueControl<DateRange> {
  legend = input.required<string>();
  startLabel = input.required<string>();
  endLabel = input.required<string>();
  monthLabel = input.required<string>();
  yearLabel = input.required<string>();
  selectMonthLabel = input.required<string>();
  months = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];

  value = model<DateRange>({ start: new Date(Number.NaN), end: new Date(Number.NaN) });
  private draft = { start: { year: '', month: '' }, end: { year: '', month: '' } };

  month(endpoint: 'start' | 'end'): string {
    const date = this.value()[endpoint];
    return Number.isFinite(date.getTime())
      ? String(date.getMonth() + 1).padStart(2, '0')
      : this.draft[endpoint].month;
  }

  year(endpoint: 'start' | 'end'): number | string {
    const date = this.value()[endpoint];
    return Number.isFinite(date.getTime()) ? date.getFullYear() : this.draft[endpoint].year;
  }

  setMonth(endpoint: 'start' | 'end', event: Event): void {
    const currentYear = this.year(endpoint);
    if (currentYear !== '') this.draft[endpoint].year = String(currentYear);
    this.draft[endpoint].month = (event.currentTarget as HTMLSelectElement).value;
    this.updateDate(endpoint);
  }

  setYear(endpoint: 'start' | 'end', event: Event): void {
    const currentMonth = this.month(endpoint);
    if (currentMonth) this.draft[endpoint].month = currentMonth;
    this.draft[endpoint].year = (event.currentTarget as HTMLInputElement).value;
    this.updateDate(endpoint);
  }

  private updateDate(endpoint: 'start' | 'end'): void {
    const { year, month } = this.draft[endpoint];
    const date = year && month ? monthDate(Number(year), month) : new Date(Number.NaN);
    this.value.update((range) => ({ ...range, [endpoint]: date }));
  }
}
