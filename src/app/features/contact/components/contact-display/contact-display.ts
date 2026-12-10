import { Component, input } from '@angular/core';
import { Contact } from '../../types';

@Component({
  imports: [],
  selector: 'app-contact-display',
  templateUrl: './contact-display.html',
})
export class ContactDisplay {
  contact = input.required<Contact>();
}
