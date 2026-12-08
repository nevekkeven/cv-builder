import { Component, inject, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { DistinctionList } from '../../components/distinction-list/distinction-list';
import { DistinctionRepository } from '../../services/distinction-repository';
import { Distinction } from '../../types';

@Component({
  imports: [DistinctionList, TranslocoPipe],
  selector: 'app-distinction-page',
  templateUrl: './distinction-page.html',
})
export class DistinctionPage {
  private readonly repository = inject(DistinctionRepository);

  distinctions = signal(this.repository.getAll());
  editingDistinction = signal<Distinction | null>(null);
  creatingDistinction = signal(false);

  startCreating(): void {
    this.creatingDistinction.set(true);
    this.editingDistinction.set({ id: '', name: '', date: '' });
  }

  startEditing(distinction: Distinction): void {
    this.creatingDistinction.set(false);
    this.editingDistinction.set({ ...distinction });
  }

  saveDistinction(distinction: Distinction): void {
    const normalized = { ...distinction, name: distinction.name.trim() };
    if (!normalized.name || !normalized.date) {
      throw new Error('A distinction must have a name and a date.');
    }

    if (this.creatingDistinction()) {
      this.repository.create({ name: normalized.name, date: normalized.date });
    } else {
      this.repository.update(normalized.id, normalized);
    }

    this.distinctions.set(this.repository.getAll());
    this.editingDistinction.set(null);
    this.creatingDistinction.set(false);
  }

  deleteDistinction(id: string): void {
    this.repository.delete(id);
    this.distinctions.set(this.repository.getAll());
  }

  cancelEditing(): void {
    this.editingDistinction.set(null);
    this.creatingDistinction.set(false);
  }
}
