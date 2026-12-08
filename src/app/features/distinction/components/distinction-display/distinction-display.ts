import { Component, input } from '@angular/core';
import { Distinction } from '../../types';

@Component({
  selector: 'app-distinction-display',
  templateUrl: './distinction-display.html',
})
export class DistinctionDisplay {
  distinction = input.required<Distinction>();
}
