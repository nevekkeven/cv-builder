import { Component, inject, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { CertificateAndPermitList } from '../../components/certificate-and-permit-list/certificate-and-permit-list';
import { CertificateAndPermitRepository } from '../../services/certificate-and-permit-repository';
import { CertificateAndPermit } from '../../types';

@Component({
  imports: [CertificateAndPermitList, TranslocoPipe],
  selector: 'app-certificates-and-permits-page',
  templateUrl: './certificates-and-permits-page.html',
})
export class CertificatesAndPermitsPage {
  private readonly repository = inject(CertificateAndPermitRepository);

  items = signal(this.repository.getAll());
  editingItem = signal<CertificateAndPermit | null>(null);
  creatingItem = signal(false);

  startCreating(): void {
    this.creatingItem.set(true);
    this.editingItem.set({ id: '', name: '', date: '' });
  }

  startEditing(item: CertificateAndPermit): void {
    this.creatingItem.set(false);
    this.editingItem.set({ ...item });
  }

  saveItem(item: CertificateAndPermit): void {
    const normalized = { ...item, name: item.name.trim() };
    if (!normalized.name || !normalized.date) {
      throw new Error('A certificate or permit must have a name and a date.');
    }

    if (this.creatingItem()) {
      this.repository.create({ name: normalized.name, date: normalized.date });
    } else {
      this.repository.update(normalized.id, normalized);
    }

    this.items.set(this.repository.getAll());
    this.editingItem.set(null);
    this.creatingItem.set(false);
  }

  deleteItem(id: string): void {
    this.repository.delete(id);
    this.items.set(this.repository.getAll());
  }

  cancelEditing(): void {
    this.editingItem.set(null);
    this.creatingItem.set(false);
  }
}
