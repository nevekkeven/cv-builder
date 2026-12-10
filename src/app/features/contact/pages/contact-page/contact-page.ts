import { Component, inject, signal } from '@angular/core';
import { ContactProfile } from '../../components/contact-profile/contact-profile';
import { ContactRepository } from '../../services/contact-repository';
import { Contact } from '../../types';

@Component({
  imports: [ContactProfile],
  selector: 'app-contact-page',
  templateUrl: './contact-page.html',
})
export class ContactPage {
  private readonly contactRepository = inject(ContactRepository);

  contact = signal(this.contactRepository.get());
  editingContact = signal<Contact | null>(
    this.contact() === null
      ? {
          firstName: '',
          lastName: '',
          address: {
            street: '',
            city: '',
            zipCode: '',
            country: '',
          },
          phone: '',
          email: '',
        }
      : null,
  );

  startEditing(): void {
    const contact = this.contact();
    if (contact) {
      this.editingContact.set({
        ...contact,
        address: { ...contact.address },
      });
    }
  }

  saveContact(contact: Contact): void {
    this.contact.set(this.contactRepository.save(contact));
    this.editingContact.set(null);
  }

  cancelEditing(): void {
    this.editingContact.set(null);
  }
}
