import { TestBed } from '@angular/core/testing';
import { CertificateAndPermitRepository } from './certificate-and-permit-repository';

describe('CertificateAndPermitRepository', () => {
  let repository: CertificateAndPermitRepository;

  beforeEach(() => {
    localStorage.removeItem('certificates-and-permits');
    TestBed.configureTestingModule({});
    repository = TestBed.inject(CertificateAndPermitRepository);
  });

  it('creates, reads, updates, and deletes records', () => {
    const created = repository.create({ name: 'First Aid', date: '2025-03-15' });
    expect(created.id).toBeTruthy();
    expect(repository.getAll()).toEqual([created]);

    const updated = { ...created, name: 'Advanced First Aid' };
    repository.update(created.id, updated);
    expect(repository.getAll()).toEqual([updated]);

    repository.delete(created.id);
    expect(repository.getAll()).toEqual([]);
  });

  it('throws when updating a missing record', () => {
    expect(() => repository.update('missing', {
      id: 'missing',
      name: 'First Aid',
      date: '2025-03-15',
    })).toThrowError('Certificate or permit with id "missing" not found.');
  });
});
