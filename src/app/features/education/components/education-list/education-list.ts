import { Component, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { isValidDateRange } from '../../../../common/types/date-range';
import { EducationDisplay } from '../education-display/education-display';
import { EducationEdit } from '../education-edit/education-edit';
import { Education } from '../../types';

@Component({
  imports: [EducationDisplay, EducationEdit, TranslocoPipe],
  selector: 'app-education-list',
  templateUrl: './education-list.html',
})
export class EducationList {
  educations = input.required<Education[]>();
  editingEducation = input<Education | null>(null);
  creatingEducation = input(false);
  createRequested = output<void>();
  editRequested = output<Education>();
  draftChange = output<Education>();
  saveRequested = output<Education>();
  cancelRequested = output<void>();
  deleteRequested = output<string>();

  canSave(education: Education): boolean {
    return education.name.trim().length > 0
      && education.institutionName.trim().length > 0
      && education.place.trim().length > 0
      && isValidDateRange(education.educationPeriod);
  }
}
