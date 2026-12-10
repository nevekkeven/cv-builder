import { Component, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { DistinctionDisplay } from '../distinction-display/distinction-display';
import { DistinctionEdit } from '../distinction-edit/distinction-edit';
import { Distinction } from '../../types';

@Component({
  imports: [DistinctionDisplay, DistinctionEdit, TranslocoPipe],
  selector: 'app-distinction-list',
  templateUrl: './distinction-list.html',
})
export class DistinctionList {
  distinctions = input.required<Distinction[]>();
  editingDistinction = input<Distinction | null>(null);
  creatingDistinction = input(false);
  createRequested = output<void>();
  editRequested = output<Distinction>();
  draftChange = output<Distinction>();
  saveRequested = output<Distinction>();
  cancelRequested = output<void>();
  deleteRequested = output<string>();

  canSave(distinction: Distinction): boolean {
    return (
      Object.values(distinction.name).some((value) => value.trim().length > 0) &&
      distinction.date.length > 0
    );
  }
}
