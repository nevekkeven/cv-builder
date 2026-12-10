import { Component, model } from '@angular/core';
import { form, FormField, FormValueControl } from '@angular/forms/signals';
import { TranslocoPipe } from '@jsverse/transloco';
import { TextInput } from '../../../../common/components/input/input';
import { AddressEdit } from '../../../address/components/address-edit/address-edit';
import { Contact } from '../../types';

@Component({
  imports: [FormField, TranslocoPipe, TextInput, AddressEdit],
  selector: 'app-contact-edit',
  templateUrl: './contact-edit.html',
})
export class ContactEdit implements FormValueControl<Contact> {
  value = model<Contact>({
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
  });

  contactForm = form(this.value);
}
