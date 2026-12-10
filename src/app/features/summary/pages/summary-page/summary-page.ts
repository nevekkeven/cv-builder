import { Component, inject, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { SummaryList } from '../../components/summary-list/summary-list';
import { SummaryRepository } from '../../services/summary-repository';
import { Summary } from '../../types';

@Component({
  imports: [SummaryList, TranslocoPipe],
  selector: 'app-summary-page',
  templateUrl: './summary-page.html',
})
export class SummaryPage {
  private readonly repository = inject(SummaryRepository);

  summaries = signal(this.repository.getAll());
  editingSummary = signal<Summary | null>(null);
  creatingSummary = signal(false);

  startCreating(): void {
    this.creatingSummary.set(true);
    this.editingSummary.set({ id: '', text: '' });
  }

  startEditing(summary: Summary): void {
    this.creatingSummary.set(false);
    this.editingSummary.set({ ...summary });
  }

  saveSummary(summary: Summary): void {
    if (!summary.text.trim()) {
      throw new Error('A summary must contain text.');
    }

    if (this.creatingSummary()) {
      this.repository.create({ text: summary.text });
    } else {
      this.repository.update(summary.id, summary);
    }

    this.summaries.set(this.repository.getAll());
    this.editingSummary.set(null);
    this.creatingSummary.set(false);
  }

  deleteSummary(id: string): void {
    this.repository.delete(id);
    this.summaries.set(this.repository.getAll());
  }

  cancelEditing(): void {
    this.editingSummary.set(null);
    this.creatingSummary.set(false);
  }
}
