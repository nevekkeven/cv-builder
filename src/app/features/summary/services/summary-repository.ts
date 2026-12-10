import { Service } from '@angular/core';
import { Summary } from '../types';

@Service()
export class SummaryRepository {
  private readonly storageKey = 'summaries';

  getAll(): Summary[] {
    const data = localStorage.getItem(this.storageKey);

    return data ? (JSON.parse(data) as Summary[]) : [];
  }

  create(summary: Omit<Summary, 'id'>): Summary {
    const summaries = this.getAll();
    const created: Summary = {
      ...summary,
      id: crypto.randomUUID(),
    };

    summaries.push(created);
    this.save(summaries);
    return created;
  }

  update(id: string, summary: Summary): void {
    const summaries = this.getAll();
    const index = summaries.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error(`Summary with id "${id}" not found.`);
    }

    summaries[index] = summary;
    this.save(summaries);
  }

  delete(id: string): void {
    this.save(this.getAll().filter((item) => item.id !== id));
  }

  private save(summaries: Summary[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(summaries));
  }
}
