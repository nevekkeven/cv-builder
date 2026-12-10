import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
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
        start: { year: 2022, month: '01' },
        end: { year: 2024, month: '12' },
      },
      companyId: 'company-1',
      tasks: [],
      technologies: [],
    },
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
      jobIds: ['job-1'],
      educationIds: [],
      certificateAndPermitIds: [],
      distinctionIds: [],
    });

    expect(component.cvs()).toEqual([{
      id: 'cv-1',
      name: 'Frontend',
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
});
