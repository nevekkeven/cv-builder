import { monthDate } from '../../../common/types/date-range';
import { TestBed } from '@angular/core/testing';
import { EducationRepository } from './education-repository';

describe('EducationRepository', () => {
  let repository: EducationRepository;

  beforeEach(() => {
    localStorage.removeItem('educations');
    TestBed.configureTestingModule({});
    repository = TestBed.inject(EducationRepository);
  });

  it('creates, reads, updates, and deletes educations', () => {
    const created = repository.create({
      name: 'Computer science',
      institutionName: 'University of Montreal',
      place: 'Montreal',
      educationPeriod: {
        start: monthDate(2022, '09'),
        end: monthDate(2025, '06'),
      },
    });
    expect(created.id).toBeTruthy();
    expect(repository.getAll()).toEqual([created]);

    const updated = { ...created, name: 'Updated education' };
    repository.update(created.id, updated);
    expect(repository.getAll()).toEqual([updated]);

    repository.delete(created.id);
    expect(repository.getAll()).toEqual([]);
  });

  it('throws when updating a missing education', () => {
    expect(() => repository.update('missing', {
      id: 'missing',
      name: 'Computer science',
      institutionName: 'University of Montreal',
      place: 'Montreal',
      educationPeriod: {
        start: monthDate(2022, '09'),
        end: monthDate(2025, '06'),
      },
    })).toThrowError('Education with id "missing" not found.');
  });
});
