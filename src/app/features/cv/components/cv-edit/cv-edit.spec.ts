import { monthDate } from '../../../../common/types/date-range';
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
    fixture.componentRef.setInput('summaries', [
      { id: 'summary-1', text: 'A long professional summary' },
      { id: 'summary-2', text: 'A second summary' },
    ]);
    fixture.componentRef.setInput('links', [
      { id: 'link-1', link: 'https://example.com' },
      { id: 'link-2', link: 'https://example.org' },
    ]);
    fixture.componentRef.setInput('jobs', [
      {
        id: 'job-1',
        positionName: 'Developer',
        jobPeriod: {
          start: monthDate(2022, '01'),
          end: monthDate(2024, '12'),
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
    const checkbox = Array.from(
      fixture.nativeElement.querySelectorAll('input[type="checkbox"]') as NodeListOf<HTMLInputElement>,
    ).find((input) => input.parentElement?.textContent?.includes('Developer'));
    expect(checkbox).toBeTruthy();
    if (!checkbox) {
      return;
    }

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

  it('keeps only one selected summary ID and allows clearing it', () => {
    component.selectSummary('summary-1');
    component.selectSummary('summary-2');

    expect(component.value().summaryId).toBe('summary-2');

    component.selectSummary('');
    expect(component.value().summaryId).toBe('');
  });

  it('updates selected link IDs', () => {
    const event = { currentTarget: { checked: true } } as unknown as Event;

    component.toggleLink('link-1', event);
    component.toggleLink('link-2', event);

    expect(component.value().linkIds).toEqual(['link-1', 'link-2']);
  });
});
