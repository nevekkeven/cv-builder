import { monthDate } from '../../../../common/types/date-range';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { CompanyRepository } from '../../../company/services/company-repository';
import { Company } from '../../../company/types';
import { JobRepository } from '../../services/job-repository';
import { Job } from '../../types';
import { JobListPage } from './job-list-page';

describe('JobListPage', () => {
  let component: JobListPage;
  let fixture: ComponentFixture<JobListPage>;
  const storedJobs: Job[] = [];
  const createdJobs: Array<Omit<Job, 'id'>> = [];
  const updatedJobs: Array<{ id: string; job: Job }> = [];
  const company: Company = {
    id: 'company-1',
    name: 'Acme',
    address: {
      street: '1 Main Street',
      city: 'Ottawa',
      zipCode: 'K1A 0B1',
      country: 'Canada',
    },
  };
  const companyRepository = {
    getAll: () => [company],
  };
  const repository = {
    getAll: () => storedJobs,
    create: (job: Omit<Job, 'id'>) => {
      createdJobs.push(job);
      const created: Job = { ...job, id: 'job-new' };
      storedJobs.push(created);
      return created;
    },
    update: (id: string, job: Job) => {
      updatedJobs.push({ id, job });
      const index = storedJobs.findIndex((item) => item.id === id);
      storedJobs[index] = job;
    },
  };

  beforeEach(async () => {
    storedJobs.length = 0;
    createdJobs.length = 0;
    updatedJobs.length = 0;
    await TestBed.configureTestingModule({
      imports: [JobListPage, TranslocoTestingModule.forRoot({ langs: { en: {} } })],
      providers: [
        { provide: JobRepository, useValue: repository },
        { provide: CompanyRepository, useValue: companyRepository },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(JobListPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('creates a new job through the repository', () => {
    component.startCreating();
    const newJob = {
      ...component.editingJob()!,
      positionName: 'Developer',
      jobPeriod: {
        start: monthDate(2022, '01'),
        end: monthDate(2024, '12'),
      },
      companyId: company.id,
      tasks: ['Build features'],
      technologies: ['Angular'],
    };

    component.saveJob(newJob);

    expect(createdJobs).toEqual([{
      positionName: 'Developer',
      jobPeriod: {
        start: monthDate(2022, '01'),
        end: monthDate(2024, '12'),
      },
      companyId: company.id,
      tasks: ['Build features'],
      technologies: ['Angular'],
    }]);
    expect(component.jobs()).toEqual([{ ...newJob, id: 'job-new' }]);
    expect(component.editingJob()).toBeNull();
    expect(component.creatingJob()).toBe(false);
  });

  it('updates an existing job through the repository', () => {
    const existingJob: Job = {
      id: 'job-1',
      positionName: 'Developer',
      jobPeriod: {
        start: monthDate(2022, '01'),
        end: monthDate(2024, '12'),
      },
      companyId: company.id,
      tasks: [],
      technologies: [],
    };
    storedJobs.push(existingJob);
    component.jobs.set([existingJob]);
    component.startEditing(existingJob);
    const updatedJob = { ...component.editingJob()!, positionName: 'Senior developer' };

    component.saveJob(updatedJob);

    expect(updatedJobs).toEqual([{ id: existingJob.id, job: updatedJob }]);
    expect(component.jobs()).toEqual([updatedJob]);
    expect(component.editingJob()).toBeNull();
  });
});
