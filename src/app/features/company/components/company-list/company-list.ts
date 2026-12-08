import { Component, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { CompanyDisplay } from '../company-display/company-display';
import { CompanyEdit } from '../company-edit/company-edit';
import { Company } from '../../types/company';

@Component({
  imports: [CompanyDisplay, CompanyEdit, TranslocoPipe],
  selector: 'app-company-list',
  styleUrl: './company-list.scss',
  templateUrl: './company-list.html',
})
export class CompanyList {
  companies = input.required<Company[]>();
  editingCompany = input<Company | null>(null);
  creatingCompany = input(false);
  createRequested = output<void>();
  editRequested = output<Company>();
  draftChange = output<Company>();
  saveRequested = output<Company>();
  cancelRequested = output<void>();
}
