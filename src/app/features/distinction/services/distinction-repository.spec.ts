import { TestBed } from '@angular/core/testing';
import { DistinctionRepository } from './distinction-repository';

describe('DistinctionRepository', () => {
  let repository: DistinctionRepository;

  beforeEach(() => {
    localStorage.removeItem('distinctions');
    TestBed.configureTestingModule({});
    repository = TestBed.inject(DistinctionRepository);
  });

  it('creates, reads, updates, and deletes distinctions', () => {
    const created = repository.create({ name: 'Award', date: '2025-03-15' });
    expect(created.id).toBeTruthy();
    expect(repository.getAll()).toEqual([created]);

    const updated = { ...created, name: 'Updated award' };
    repository.update(created.id, updated);
    expect(repository.getAll()).toEqual([updated]);

    repository.delete(created.id);
    expect(repository.getAll()).toEqual([]);
  });

  it('throws when updating a missing distinction', () => {
    expect(() => repository.update('missing', {
      id: 'missing',
      name: 'Award',
      date: '2025-03-15',
    })).toThrowError('Distinction with id "missing" not found.');
  });
});
