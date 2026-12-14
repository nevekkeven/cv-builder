import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { Education } from '../../types';

@Component({
  imports: [DatePipe],
  selector: 'app-education-display',
  templateUrl: './education-display.html',
})
export class EducationDisplay {
  education = input.required<Education>();
}
