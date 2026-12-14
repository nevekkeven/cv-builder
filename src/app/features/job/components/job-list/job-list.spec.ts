import { monthDate } from '../../../../common/types/date-range';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { Company } from '../../../company/types';
import { JobList } from './job-list';

describe('JobList', () => {
  let fixture: ComponentFixture<JobList>;
  let component: JobList;
  const companies: Company[] = [
    {
      id: 'company-1',
      name: 'Acme',
      address: {
        street: '1 Main Street',
        city: 'Ottawa',
        zipCode: 'K1A 0B1',
        country: 'Canada',
      },
    },
    {
      id: 'company-2',
      name: 'Globex',
      address: {
        street: '2 Main Street',
        city: 'Toronto',
        zipCode: 'M5H 2N2',
        country: 'Canada',
      },
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobList, TranslocoTestingModule.forRoot({ langs: { en: {} } })],
    }).compileComponents();

    fixture = TestBed.createComponent(JobList);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('jobs', [
      {
        id: 'job-1',
        positionName: 'Developer',
        jobPeriod: {
          start: monthDate(2022, '01'),
          end: monthDate(2024, '12'),
        },
        companyId: 'company-1',
        tasks: ['Develop features', 'Review code'],
        technologies: ['Angular', 'TypeScript'],
      },
      {
        id: 'job-2',
        positionName: 'Designer',
        jobPeriod: {
          start: monthDate(2020, '01'),
          end: monthDate(2022, '12'),
        },
        companyId: 'company-2',
        tasks: [],
        technologies: [],
      },
    ]);
    fixture.componentRef.setInput('companies', companies);
    await fixture.whenStable();
  });

  it('displays jobs and replaces the edited job with JobEdit', () => {
    expect(fixture.nativeElement.querySelectorAll('app-job-display').length).toBe(2);
    expect(fixture.nativeElement.querySelectorAll('app-company-display').length).toBe(2);
    expect(fixture.nativeElement.textContent).toContain('Acme');
    expect(fixture.nativeElement.textContent).toContain('Globex');
    expect(fixture.nativeElement.textContent).toContain('Develop features');
    expect(fixture.nativeElement.textContent).toContain('Review code');
    expect(fixture.nativeElement.textContent).toContain('Angular');
    expect(fixture.nativeElement.textContent).toContain('TypeScript');

    fixture.componentRef.setInput('editingJob', component.jobs()[0]);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-job-edit').length).toBe(1);
    expect(fixture.nativeElement.querySelectorAll('app-job-display').length).toBe(1);
    expect(
      fixture.nativeElement.querySelector('app-date-range-input select').options.length,
    ).toBe(13);
  });

  it('emits requests to add and edit jobs', () => {
    let addRequested = false;
    let editedJobId: string | undefined;
    component.createRequested.subscribe(() => {
      addRequested = true;
    });
    component.editRequested.subscribe((job) => {
      editedJobId = job.id;
    });

    const buttons = fixture.nativeElement.querySelectorAll('button');
    buttons[0].click();
    buttons[1].click();

    expect(addRequested).toBe(true);
    expect(editedJobId).toBe('job-1');
  });
});
