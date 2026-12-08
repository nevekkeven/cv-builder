import { Component, inject, signal } from '@angular/core';
import { CompanyList } from '../../components/company-list/company-list';
import { CompanyRepository } from '../../services/company-repository';
import { Company } from '../../types';

@Component({
  imports: [CompanyList],
  selector: 'app-company-list-page',
  templateUrl: './company-list-page.html',
})
export class CompanyListPage {
  private readonly companyRepository = inject(CompanyRepository);

  companies = signal(this.companyRepository.getAll());
  editingCompany = signal<Company | null>(null);
  creatingCompany = signal(false);

  startEditing(company: Company): void {
    this.creatingCompany.set(false);
    this.editingCompany.set({
      ...company,
      address: { ...company.address },
    });
  }

  startCreating(): void {
    this.creatingCompany.set(true);
    this.editingCompany.set({
      id: '',
      name: '',
      address: {
        street: '',
        city: '',
        zipCode: '',
        country: '',
      },
    });
  }

  saveCompany(company: Company): void {
    if (this.creatingCompany()) {
      this.companyRepository.create({
        name: company.name,
        address: company.address,
      });
    } else {
      this.companyRepository.update(company.id, company);
    }

    this.companies.set(this.companyRepository.getAll());
    this.editingCompany.set(null);
    this.creatingCompany.set(false);
  }

  cancelEditing(): void {
    this.editingCompany.set(null);
    this.creatingCompany.set(false);
  }
}
