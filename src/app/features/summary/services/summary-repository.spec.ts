import { TestBed } from '@angular/core/testing';
import { SummaryRepository } from './summary-repository';

describe('SummaryRepository', () => {
  let repository: SummaryRepository;

  beforeEach(() => {
    localStorage.removeItem('summaries');
    TestBed.configureTestingModule({});
    repository = TestBed.inject(SummaryRepository);
  });

  it('creates, reads, updates, and deletes multiple summaries', () => {
    const first = repository.create({ text: 'First summary' });
    const second = repository.create({ text: 'Second summary' });

    expect(repository.getAll()).toEqual([first, second]);

    const updated = { ...first, text: 'Updated summary' };
    repository.update(first.id, updated);
    expect(repository.getAll()).toEqual([updated, second]);

    repository.delete(second.id);
    expect(repository.getAll()).toEqual([updated]);
  });
});
