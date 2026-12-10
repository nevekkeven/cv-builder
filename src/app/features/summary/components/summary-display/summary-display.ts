import { Component, input } from '@angular/core';
import { Summary } from '../../types';

@Component({
  imports: [],
  selector: 'app-summary-display',
  styleUrl: './summary-display.scss',
  templateUrl: './summary-display.html',
})
export class SummaryDisplay {
  summary = input.required<Summary>();
}
