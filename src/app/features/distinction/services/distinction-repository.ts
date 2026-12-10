import { Service } from '@angular/core';
import type { Translatable } from '../../../common/types';
import { Distinction } from '../types';

@Service()
export class DistinctionRepository {
  private readonly storageKey = 'distinctions';

  getAll(): Distinction[] {
    const data = localStorage.getItem(this.storageKey);

    return data
      ? (JSON.parse(data) as Array<Omit<Distinction, 'name'> & { name: string | Translatable }>).map(
          (distinction) => ({
            ...distinction,
            name: typeof distinction.name === 'string'
              ? { en: distinction.name }
              : distinction.name,
          }),
        )
      : [];
  }

  create(distinction: Omit<Distinction, 'id'>): Distinction {
    const distinctions = this.getAll();
    const created: Distinction = {
      ...distinction,
      id: crypto.randomUUID(),
    };

    distinctions.push(created);
    this.save(distinctions);
    return created;
  }

  update(id: string, distinction: Distinction): void {
    const distinctions = this.getAll();
    const index = distinctions.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error(`Distinction with id "${id}" not found.`);
    }

    distinctions[index] = distinction;
    this.save(distinctions);
  }

  delete(id: string): void {
    this.save(this.getAll().filter((item) => item.id !== id));
  }

  private save(distinctions: Distinction[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(distinctions));
  }
}
