import { LocalizedPipe } from '../../../../../../common/pipes/localized.pipe';
import { Component, input } from '@angular/core';
import { Distinction } from '../../../../../distinction/types';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe, LocalizedPipe],
  selector: 'app-compact-award-display',
  styleUrl: './compact-award-display.scss',
  templateUrl: './compact-award-display.html',
})
export class CompactAwardDisplay {
  distinction = input.required<Distinction>();
}
