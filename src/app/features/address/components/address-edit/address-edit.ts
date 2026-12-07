import { Component, model } from '@angular/core';
import { form, FormField, FormValueControl } from '@angular/forms/signals';
import { TextInput } from '../../../../common/components/input/input';
import { Address } from '../../types/address';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  imports: [FormField, TranslocoPipe, TextInput],
  selector: 'app-address-edit',
  styleUrl: './address-edit.scss',
  templateUrl: './address-edit.html',
})
export class AddressEdit implements FormValueControl<Address> {
  value = model<Address>({
    street: '',
    city: '',
    zipCode: '',
    country: ''
  });
  addressForm = form(this.value);
}
