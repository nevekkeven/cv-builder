import { Component, input } from '@angular/core';
import { Contact } from '../../../../../contact/types';
import { InlineList } from '../../../../../../common/directives/inline-list';

@Component({
  imports: [InlineList],
  selector: 'app-compact-contact-display',
  styleUrl: './compact-contact-display.scss',
  templateUrl: './compact-contact-display.html',
})
export class CompactContactDisplay {
  contact = input.required<Contact>();
}
