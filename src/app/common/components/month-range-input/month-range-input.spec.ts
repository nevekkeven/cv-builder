import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MonthRangeInput } from './month-range-input';

describe('MonthRangeInput', () => {
  let component: MonthRangeInput;
  let fixture: ComponentFixture<MonthRangeInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthRangeInput],
    }).compileComponents();

    fixture = TestBed.createComponent(MonthRangeInput);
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
      start: { month: '01', year: 2022 },
      end: { month: '12', year: 2024 },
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
      start: { month: '02', year: 2023 },
      end: { month: '11', year: 2025 },
    });
  });
});
