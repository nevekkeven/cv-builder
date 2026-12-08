import { Service } from '@angular/core';
import { CertificateAndPermit } from '../types';

@Service()
export class CertificateAndPermitRepository {
  private readonly storageKey = 'certificates-and-permits';

  getAll(): CertificateAndPermit[] {
    const data = localStorage.getItem(this.storageKey);

    return data ? JSON.parse(data) as CertificateAndPermit[] : [];
  }

  create(item: Omit<CertificateAndPermit, 'id'>): CertificateAndPermit {
    const items = this.getAll();
    const created: CertificateAndPermit = {
      ...item,
      id: crypto.randomUUID(),
    };

    items.push(created);
    this.save(items);
    return created;
  }

  update(id: string, item: CertificateAndPermit): void {
    const items = this.getAll();
    const index = items.findIndex((entry) => entry.id === id);

    if (index === -1) {
      throw new Error(`Certificate or permit with id "${id}" not found.`);
    }

    items[index] = item;
    this.save(items);
  }

  delete(id: string): void {
    this.save(this.getAll().filter((item) => item.id !== id));
  }

  private save(items: CertificateAndPermit[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }
}
