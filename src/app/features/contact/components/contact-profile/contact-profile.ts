import { Component, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { Contact } from '../../types';
import { ContactDisplay } from '../contact-display/contact-display';
import { ContactEdit } from '../contact-edit/contact-edit';

@Component({
  imports: [ContactDisplay, ContactEdit, TranslocoPipe],
  selector: 'app-contact-profile',
  templateUrl: './contact-profile.html',
})
export class ContactProfile {
  contact = input<Contact | null>(null);
  editingContact = input<Contact | null>(null);
  editRequested = output<void>();
  draftChange = output<Contact>();
  saveRequested = output<Contact>();
  cancelRequested = output<void>();
}
