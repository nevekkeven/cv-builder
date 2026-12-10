import { TestBed } from '@angular/core/testing';
import { LinkRepository } from './link-repository';

describe('LinkRepository', () => {
  let repository: LinkRepository;

  beforeEach(() => {
    localStorage.removeItem('links');
    TestBed.configureTestingModule({});
    repository = TestBed.inject(LinkRepository);
  });

  it('creates, reads, updates, and deletes multiple links', () => {
    const first = repository.create({ link: 'https://example.com' });
    const second = repository.create({ link: 'https://example.org' });

    expect(repository.getAll()).toEqual([first, second]);

    const updated = { ...first, link: 'https://updated.example.com' };
    repository.update(first.id, updated);
    expect(repository.getAll()).toEqual([updated, second]);

    repository.delete(second.id);
    expect(repository.getAll()).toEqual([updated]);
  });
});
