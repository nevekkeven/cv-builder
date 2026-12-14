import { monthDate } from '../../../../common/types/date-range';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { ContactRepository } from '../../../contact/services/contact-repository';
import { Contact } from '../../../contact/types';
import { SummaryRepository } from '../../../summary/services/summary-repository';
import { Summary } from '../../../summary/types';
import { LinkRepository } from '../../../link/services/link-repository';
import { Link } from '../../../link/types';
import { CompanyRepository } from '../../../company/services/company-repository';
import { CertificateAndPermitRepository } from '../../../certificates-and-permits/services/certificate-and-permit-repository';
import { DistinctionRepository } from '../../../distinction/services/distinction-repository';
import { EducationRepository } from '../../../education/services/education-repository';
import { JobRepository } from '../../../job/services/job-repository';
import { CvRepository } from '../../services/cv-repository';
import { Cv } from '../../types';
import { CvListPage } from './cv-list-page';

describe('CvListPage', () => {
  let component: CvListPage;
  let fixture: ComponentFixture<CvListPage>;
  const storedCvs: Cv[] = [];
  const jobs = [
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
  ];
  const contact: Contact = {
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
  };
  const summaries: Summary[] = [
    { id: 'summary-1', text: 'Experienced software developer.' },
    { id: 'summary-2', text: 'A second professional profile.' },
  ];
  const links: Link[] = [
    { id: 'link-1', link: 'https://example.com' },
    { id: 'link-2', link: 'https://example.org' },
  ];
  const cvRepository = {
    getAll: () => storedCvs,
    create: (cv: Omit<Cv, 'id'>) => {
      const created = { ...cv, id: 'cv-1' };
      storedCvs.push(created);
      return created;
    },
    update: (id: string, cv: Cv) => {
      const index = storedCvs.findIndex((item) => item.id === id);
      storedCvs[index] = cv;
    },
  };

  beforeEach(async () => {
    storedCvs.length = 0;
    await TestBed.configureTestingModule({
      imports: [CvListPage, TranslocoTestingModule.forRoot({ langs: { en: {} } })],
      providers: [
        { provide: CvRepository, useValue: cvRepository },
        { provide: ContactRepository, useValue: { get: () => contact } },
        { provide: SummaryRepository, useValue: { getAll: () => summaries } },
        { provide: LinkRepository, useValue: { getAll: () => links } },
        { provide: JobRepository, useValue: { getAll: () => jobs } },
        { provide: CompanyRepository, useValue: { getAll: () => [] } },
        { provide: EducationRepository, useValue: { getAll: () => [] } },
        { provide: CertificateAndPermitRepository, useValue: { getAll: () => [] } },
        { provide: DistinctionRepository, useValue: { getAll: () => [] } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CvListPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('creates a named CV with selected job IDs', () => {
    component.startCreating();
    component.saveCv({
      id: '',
      name: 'Frontend',
      summaryId: 'summary-1',
      linkIds: ['link-1'],
      jobIds: ['job-1'],
      educationIds: [],
      certificateAndPermitIds: [],
      distinctionIds: [],
    });

    expect(component.cvs()).toEqual([{
      id: 'cv-1',
      name: 'Frontend',
      summaryId: 'summary-1',
      linkIds: ['link-1'],
      jobIds: ['job-1'],
      educationIds: [],
      certificateAndPermitIds: [],
      distinctionIds: [],
    }]);
    expect(component.editingCv()).toBeNull();
    expect(component.creatingCv()).toBe(false);
  });

  it('updates an existing CV', () => {
    const cv: Cv = {
      id: 'cv-existing',
      name: 'Frontend',
      summaryId: '',
      linkIds: [],
      jobIds: ['job-1'],
      educationIds: [],
      certificateAndPermitIds: [],
      distinctionIds: [],
    };
    storedCvs.push(cv);
    component.cvs.set([cv]);
    component.startEditing(cv);
    component.saveCv({ ...component.editingCv()!, name: 'Frontend and backend' });

    expect(component.cvs()).toEqual([
      { ...cv, name: 'Frontend and backend', jobIds: ['job-1'] },
    ]);
  });

  it('displays the contact before the CV title', () => {
    const cv: Cv = {
      id: 'cv-contact',
      name: 'Frontend',
      summaryId: '',
      linkIds: [],
      jobIds: [],
      educationIds: [],
      certificateAndPermitIds: [],
      distinctionIds: [],
    };
    component.cvs.set([cv]);
    fixture.detectChanges();

    const headings = Array.from(
      fixture.nativeElement.querySelectorAll('h2') as NodeListOf<HTMLHeadingElement>,
      (heading) => heading.textContent?.trim() ?? '',
    );

    expect(headings[0]).toBe('Ada Lovelace');
    expect(headings[1]).toBe('Frontend');
  });

  it('renders the selected summary text in the CV', () => {
    const cv: Cv = {
      id: 'cv-summary',
      name: 'Frontend',
      summaryId: 'summary-1',
      linkIds: [],
      jobIds: [],
      educationIds: [],
      certificateAndPermitIds: [],
      distinctionIds: [],
    };
    component.cvs.set([cv]);
    fixture.detectChanges();

    const summaries = fixture.nativeElement.querySelectorAll('app-summary-display');
    expect(summaries.length).toBe(1);
    expect(fixture.nativeElement.textContent).toContain('Experienced software developer.');
    expect(fixture.nativeElement.textContent).not.toContain('A second professional profile.');
    expect(component.cvDisplayModel(cv).summary).toBe('Experienced software developer.');
  });

  it('renders the selected links in the CV', () => {
    const cv: Cv = {
      id: 'cv-links',
      name: 'Frontend',
      summaryId: '',
      linkIds: ['link-1', 'link-2'],
      jobIds: [],
      educationIds: [],
      certificateAndPermitIds: [],
      distinctionIds: [],
    };
    component.cvs.set([cv]);
    fixture.detectChanges();

    const displayedLinks = fixture.nativeElement.querySelectorAll('app-link-display a');
    expect(displayedLinks.length).toBe(2);
    expect(displayedLinks[0].getAttribute('href')).toBe('https://example.com');
    expect(displayedLinks[1].getAttribute('href')).toBe('https://example.org');
  });
});
