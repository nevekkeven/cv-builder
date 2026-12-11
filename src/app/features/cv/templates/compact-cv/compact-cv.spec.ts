import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { CompactCv } from './compact-cv';

describe('CompactCv', () => {
  let component: CompactCv;
  let fixture: ComponentFixture<CompactCv>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompactCv, TranslocoTestingModule.forRoot({ langs: { en: {} } })],
    }).compileComponents();

    fixture = TestBed.createComponent(CompactCv);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('cv', {
      id: 'cv-1',
      name: 'Test CV',
      summaryIds: [],
      linkIds: [],
      jobIds: [],
      educationIds: [],
      certificateAndPermitIds: [],
      distinctionIds: [],
      contact: null,
      summaries: [],
      links: [],
      jobs: [],
      companies: [],
      educations: [],
      certificatesAndPermits: [],
      distinctions: [],
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('uses the contact, summaries, and links from its CV input', () => {
    fixture.componentRef.setInput('cv', {
      ...component.cv(),
      contact: {
        firstName: 'Ada',
        lastName: 'Lovelace',
        address: {
          street: '1 Main Street',
          city: 'London',
          zipCode: 'SW1A 1AA',
          country: 'United Kingdom',
        },
        phone: '123456789',
        email: 'ada@example.com',
      },
      summaries: [{ id: 'summary-1', text: 'Experienced developer.' }],
      links: [{ id: 'link-1', link: 'https://example.com' }],
    });
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('app-contact-display')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('app-summary-display')).toBeTruthy();
    expect(
      fixture.nativeElement.querySelector('app-link-display a').getAttribute('href'),
    ).toBe('https://example.com');
  });
});
