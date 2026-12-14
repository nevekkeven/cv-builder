import { monthDate } from '../../types/date-range';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DateRangeInput } from './date-range-input';

describe('DateRangeInput', () => {
  let component: DateRangeInput;
  let fixture: ComponentFixture<DateRangeInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DateRangeInput],
    }).compileComponents();

    fixture = TestBed.createComponent(DateRangeInput);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('legend', 'Period');
    fixture.componentRef.setInput('startLabel', 'Start month');
    fixture.componentRef.setInput('endLabel', 'End month');
    fixture.componentRef.setInput('monthLabel', 'Month');
    fixture.componentRef.setInput('yearLabel', 'Year');
    fixture.componentRef.setInput('selectMonthLabel', 'Select a month');
    await fixture.whenStable();
  });

  it('lets the user change the year and month for both ends of a range', () => {
    component.value.set({
      start: monthDate(2022, '01'),
      end: monthDate(2024, '12'),
    });
    fixture.detectChanges();

    const [startMonth, endMonth] = fixture.nativeElement.querySelectorAll('select');
    const [startYear, endYear] = fixture.nativeElement.querySelectorAll('input');

    startMonth.value = '02';
    startMonth.dispatchEvent(new Event('change', { bubbles: true }));
    startYear.value = '2023';
    startYear.dispatchEvent(new Event('input'));
    endMonth.value = '11';
    endMonth.dispatchEvent(new Event('change', { bubbles: true }));
    endYear.value = '2025';
    endYear.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(component.value()).toEqual({
      start: monthDate(2023, '02'),
      end: monthDate(2025, '11'),
    });
  });
});
