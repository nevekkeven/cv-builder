import { Component, input } from '@angular/core';
import { Education } from '../../types';

@Component({
  selector: 'app-education-display',
  templateUrl: './education-display.html',
})
export class EducationDisplay {
  education = input.required<Education>();
}
