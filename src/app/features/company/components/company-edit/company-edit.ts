import { Component, model, signal } from '@angular/core';
import { AddressEdit } from '../../../address/components/address-edit/address-edit';
import { TextInput } from '../../../../common/components/input/input';
import { TranslocoPipe } from '@jsverse/transloco';
import { form, FormField, FormValueControl, readonly } from '@angular/forms/signals';
import { Company } from '../../types';

@Component({
  imports: [FormField, TranslocoPipe, TextInput, AddressEdit],
  selector: 'app-company-edit',
  styleUrl: './company-edit.scss',
  templateUrl: './company-edit.html',
})
export class CompanyEdit implements FormValueControl<Company> {
  value = model<Company>({
    id: '',
    name: '',
    address: {
      "street": '',
      "city": '',
      "zipCode": '',
      "country": ''
    }
  });

  companyForm = form(this.value, (path) => {
    readonly(path.id);
  });
}
