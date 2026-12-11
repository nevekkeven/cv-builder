import { Component, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { NgxPrintDirective } from 'ngx-print';
import { CompactCv } from '../../templates/compact-cv/compact-cv';
import type { CvDisplayModel } from '../../types/cv-display-model';

@Component({
  imports: [
    TranslocoPipe,
    NgxPrintDirective,
    CompactCv
],
  selector: 'app-cv-display',
  styleUrl: './cv-display.scss',
  templateUrl: './cv-display.html',
})
export class CvDisplay {
  cv = input.required<CvDisplayModel>();

  downloadPdf(): void {
    window.print();
  }
}
