import { Component, inject, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { isValidMonthRange } from '../../../../common/types/month-range';
import { EducationList } from '../../components/education-list/education-list';
import { EducationRepository } from '../../services/education-repository';
import { Education } from '../../types';

@Component({
  imports: [EducationList, TranslocoPipe],
  selector: 'app-education-page',
  templateUrl: './education-page.html',
})
export class EducationPage {
  private readonly repository = inject(EducationRepository);

  educations = signal(this.repository.getAll());
  editingEducation = signal<Education | null>(null);
  creatingEducation = signal(false);

  startCreating(): void {
    this.creatingEducation.set(true);
    this.editingEducation.set({
      id: '',
      name: '',
      place: '',
      educationPeriod: {
        start: { year: null, month: '' },
        end: { year: null, month: '' },
      },
    });
  }

  startEditing(education: Education): void {
    this.creatingEducation.set(false);
    this.editingEducation.set({ ...education });
  }

  saveEducation(education: Education): void {
    const normalized = {
      ...education,
      name: education.name.trim(),
      place: education.place.trim(),
    };
    if (!normalized.name || !normalized.place || !isValidMonthRange(normalized.educationPeriod)) {
      throw new Error('An education must have a name, a place, and a valid month range.');
    }

    if (this.creatingEducation()) {
      this.repository.create({
        name: normalized.name,
        place: normalized.place,
        educationPeriod: normalized.educationPeriod,
      });
    } else {
      this.repository.update(normalized.id, normalized);
    }

    this.educations.set(this.repository.getAll());
    this.editingEducation.set(null);
    this.creatingEducation.set(false);
  }

  deleteEducation(id: string): void {
    this.repository.delete(id);
    this.educations.set(this.repository.getAll());
  }

  cancelEditing(): void {
    this.editingEducation.set(null);
    this.creatingEducation.set(false);
  }
}
