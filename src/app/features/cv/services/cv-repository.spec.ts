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
      summaryId: 'summary-1',
      linkIds: ['link-1'],
      jobIds: ['job-1'],
      educationIds: ['education-1'],
      certificateAndPermitIds: ['certificate-1'],
      distinctionIds: ['distinction-1'],
    });

    expect(created.id).toBeTruthy();
    expect(repository.getAll()).toEqual([created]);

    const updated = { ...created, jobIds: ['job-1', 'job-2'] };
    repository.update(created.id, updated);
    expect(repository.getAll()).toEqual([updated]);
  });

  it('initializes new selection arrays for existing CVs', () => {
    localStorage.setItem('cvs', JSON.stringify([{
      id: 'existing',
      name: 'Legacy CV',
      summaryIds: ['summary-1', 'summary-2'],
      jobIds: ['job-1'],
    }]));

    expect(repository.getAll()).toEqual([{
      id: 'existing',
      name: 'Legacy CV',
      summaryId: 'summary-1',
      linkIds: [],
      jobIds: ['job-1'],
      educationIds: [],
      certificateAndPermitIds: [],
      distinctionIds: [],
    }]);
  });

  it('throws when updating a missing CV', () => {
    expect(() => repository.update('missing', {
      id: 'missing',
      name: 'Frontend Developer',
      summaryId: '',
      linkIds: [],
      jobIds: [],
      educationIds: [],
      certificateAndPermitIds: [],
      distinctionIds: [],
    })).toThrowError('CV with id "missing" not found.');
  });
});
