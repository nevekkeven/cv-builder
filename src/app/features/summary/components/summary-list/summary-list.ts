import { Component, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { Summary } from '../../types';
import { SummaryDisplay } from '../summary-display/summary-display';
import { SummaryEdit } from '../summary-edit/summary-edit';

@Component({
  imports: [SummaryDisplay, SummaryEdit, TranslocoPipe],
  selector: 'app-summary-list',
  templateUrl: './summary-list.html',
})
export class SummaryList {
  summaries = input.required<Summary[]>();
  editingSummary = input<Summary | null>(null);
  creatingSummary = input(false);
  createRequested = output<void>();
  editRequested = output<Summary>();
  draftChange = output<Summary>();
  saveRequested = output<Summary>();
  cancelRequested = output<void>();
  deleteRequested = output<string>();

  canSave(summary: Summary): boolean {
    return summary.text.trim().length > 0;
  }
}
