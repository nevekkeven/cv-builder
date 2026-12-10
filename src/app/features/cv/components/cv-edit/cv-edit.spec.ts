import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { CvEdit } from './cv-edit';

describe('CvEdit', () => {
  let component: CvEdit;
  let fixture: ComponentFixture<CvEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvEdit, TranslocoTestingModule.forRoot({ langs: { en: {} } })],
    }).compileComponents();

    fixture = TestBed.createComponent(CvEdit);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('jobs', [
      {
        id: 'job-1',
        positionName: 'Developer',
        jobPeriod: {
          start: { year: 2022, month: '01' },
          end: { year: 2024, month: '12' },
        },
        companyId: 'company-1',
        tasks: [],
        technologies: [],
      },
    ]);
    fixture.componentRef.setInput('educations', []);
    fixture.componentRef.setInput('certificatesAndPermits', []);
    fixture.componentRef.setInput('distinctions', []);
    await fixture.whenStable();
  });

  it('updates the selected job IDs when a checkbox changes', () => {
    const checkbox = fixture.nativeElement.querySelector('input[type="checkbox"]');
    checkbox.checked = true;
    checkbox.dispatchEvent(new Event('change'));

    expect(component.value().jobIds).toEqual(['job-1']);
  });

  it('updates selected education, certificate, and distinction IDs', () => {
    const educationEvent = { currentTarget: { checked: true } } as unknown as Event;
    const certificateEvent = { currentTarget: { checked: true } } as unknown as Event;
    const distinctionEvent = { currentTarget: { checked: true } } as unknown as Event;

    component.toggleEducation('education-1', educationEvent);
    component.toggleCertificateAndPermit('certificate-1', certificateEvent);
    component.toggleDistinction('distinction-1', distinctionEvent);

    expect(component.value().educationIds).toEqual(['education-1']);
    expect(component.value().certificateAndPermitIds).toEqual(['certificate-1']);
    expect(component.value().distinctionIds).toEqual(['distinction-1']);
  });
});
