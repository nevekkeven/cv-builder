import { Service } from '@angular/core';
import { Contact } from '../types';

@Service()
export class ContactRepository {
  private readonly storageKey = 'contact';

  get(): Contact | null {
    const data = localStorage.getItem(this.storageKey);

    return data ? (JSON.parse(data) as Contact) : null;
  }

  save(contact: Contact): Contact {
    localStorage.setItem(this.storageKey, JSON.stringify(contact));
    return contact;
  }
}
