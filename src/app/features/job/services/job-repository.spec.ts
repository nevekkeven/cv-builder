import { monthDate } from '../../../common/types/date-range';
import { TestBed } from '@angular/core/testing';
import { JobRepository } from './job-repository';

describe('JobRepository', () => {
  let repository: JobRepository;

  beforeEach(() => {
    localStorage.removeItem('jobs');
    TestBed.configureTestingModule({});
    repository = TestBed.inject(JobRepository);
  });

  it('creates, reads, and updates jobs', () => {
    const created = repository.create({
      positionName: 'Developer',
      jobPeriod: {
        start: monthDate(2022, '01'),
        end: monthDate(2024, '12'),
      },
      companyId: 'company-1',
      tasks: ['Build features'],
      technologies: ['Angular', 'TypeScript'],
    });

    expect(created.id).toBeTruthy();
    expect(repository.getAll()).toEqual([created]);

    const updated = { ...created, positionName: 'Senior developer' };
    repository.update(created.id, updated);
    expect(repository.getAll()).toEqual([updated]);
  });

  it('throws when updating a missing job', () => {
    expect(() => repository.update('missing', {
      id: 'missing',
      positionName: 'Developer',
      jobPeriod: {
        start: monthDate(2022, '01'),
        end: monthDate(2024, '12'),
      },
      companyId: 'company-1',
      tasks: [],
      technologies: [],
    })).toThrowError('Job with id "missing" not found.');
  });

  it('defaults tasks for jobs already stored without them', () => {
    localStorage.setItem('jobs', JSON.stringify([{
      id: 'job-1',
      positionName: 'Developer',
      jobPeriod: {
        start: monthDate(2022, '01'),
        end: monthDate(2024, '12'),
      },
      companyId: 'company-1',
    }]));

    expect(repository.getAll()[0].tasks).toEqual([]);
    expect(repository.getAll()[0].technologies).toEqual([]);
  });
});
