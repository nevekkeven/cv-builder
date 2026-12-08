import { TestBed } from '@angular/core/testing';
import { CvRepository } from './cv-repository';

describe('CvRepository', () => {
  let repository: CvRepository;

  beforeEach(() => {
    localStorage.removeItem('cvs');
    TestBed.configureTestingModule({});
    repository = TestBed.inject(CvRepository);
  });

  it('creates, reads, and updates CVs', () => {
    const created = repository.create({
      name: 'Frontend Developer',
      jobIds: ['job-1'],
    });

    expect(created.id).toBeTruthy();
    expect(repository.getAll()).toEqual([created]);

    const updated = { ...created, jobIds: ['job-1', 'job-2'] };
    repository.update(created.id, updated);
    expect(repository.getAll()).toEqual([updated]);
  });

  it('throws when updating a missing CV', () => {
    expect(() => repository.update('missing', {
      id: 'missing',
      name: 'Frontend Developer',
      jobIds: [],
    })).toThrowError('CV with id "missing" not found.');
  });
});
