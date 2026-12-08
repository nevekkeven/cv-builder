import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { CompanyRepository } from '../../services/company-repository';
import { Company } from '../../types';
import { CompanyListPage } from './company-list-page';

describe('CompanyListPage', () => {
  let component: CompanyListPage;
  let fixture: ComponentFixture<CompanyListPage>;
  const storedCompanies: Company[] = [];
  const createdCompanies: Array<Omit<Company, 'id'>> = [];
  const updatedCompanies: Array<{ id: string; company: Company }> = [];
  const repository = {
    getAll: () => storedCompanies,
    create: (company: Omit<Company, 'id'>) => {
      createdCompanies.push(company);
      const created: Company = { ...company, id: 'company-new' };
      storedCompanies.push(created);
      return created;
    },
    update: (id: string, company: Company) => {
      updatedCompanies.push({ id, company });
      const index = storedCompanies.findIndex((item) => item.id === id);
      storedCompanies[index] = company;
    },
  };

  beforeEach(async () => {
    storedCompanies.length = 0;
    createdCompanies.length = 0;
    updatedCompanies.length = 0;
    await TestBed.configureTestingModule({
      imports: [CompanyListPage, TranslocoTestingModule.forRoot({ langs: { en: {} } })],
      providers: [{ provide: CompanyRepository, useValue: repository }],
    }).compileComponents();

    fixture = TestBed.createComponent(CompanyListPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('creates a new company through the repository', () => {
    component.startCreating();
    const newCompany = {
      ...component.editingCompany()!,
      name: 'Acme',
    };

    component.saveCompany(newCompany);

    expect(createdCompanies).toEqual([{
      name: 'Acme',
      address: newCompany.address,
    }]);
    expect(component.companies()).toEqual([{ ...newCompany, id: 'company-new' }]);
    expect(component.editingCompany()).toBeNull();
    expect(component.creatingCompany()).toBe(false);
  });

  it('updates an existing company through the repository', () => {
    const existingCompany: Company = {
      id: 'company-1',
      name: 'Acme',
      address: {
        street: '1 Main Street',
        city: 'Ottawa',
        zipCode: 'K1A 0B1',
        country: 'Canada',
      },
    };
    storedCompanies.push(existingCompany);
    component.companies.set([existingCompany]);
    component.startEditing(existingCompany);
    const updatedCompany = { ...component.editingCompany()!, name: 'Acme Ltd.' };

    component.saveCompany(updatedCompany);

    expect(updatedCompanies).toEqual([{ id: existingCompany.id, company: updatedCompany }]);
    expect(component.companies()).toEqual([updatedCompany]);
    expect(component.editingCompany()).toBeNull();
  });
});
