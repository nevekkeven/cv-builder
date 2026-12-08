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
        start: { month: '01', year: 2022 },
        end: { month: '12', year: 2024 },
      },
      companyId: 'company-1',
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
        start: { month: '01', year: 2022 },
        end: { month: '12', year: 2024 },
      },
      companyId: 'company-1',
    })).toThrowError('Job with id "missing" not found.');
  });
});
