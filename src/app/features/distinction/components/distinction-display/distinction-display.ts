import { Component, input } from '@angular/core';
import { LocalizedPipe } from '../../../../common/pipes/localized.pipe';
import { Distinction } from '../../types';

@Component({
  imports: [LocalizedPipe],
  selector: 'app-distinction-display',
  templateUrl: './distinction-display.html',
})
export class DistinctionDisplay {
  distinction = input.required<Distinction>();
}
