import { Component, signal } from '@angular/core';
import { CompanyEdit } from '../../components/company-edit/company-edit';
import { Company } from '../../types';
import { form, FormField, readonly } from '@angular/forms/signals';

@Component({
  imports: [FormField, CompanyEdit],
  selector: 'app-company-edit-page',
  styleUrl: './company-edit-page.scss',
  templateUrl: './company-edit-page.html',
})
export class CompanyEditPage {
  companyModel = signal<Company>({
    id: '',
    name: '',
    address: {
      street: '',
      city: '',
      zipCode: '',
      country: ''
    }
  });
  companyForm = form(this.companyModel, (path) => {
    readonly(path.id);
  });
}
