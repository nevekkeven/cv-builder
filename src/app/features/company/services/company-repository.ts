import { Service } from '@angular/core';
import { Company } from '../types';

@Service()
export class CompanyRepository {
    private readonly storageKey = 'companies';

    getAll(): Company[] {
        const data = localStorage.getItem(this.storageKey);

        return data ? JSON.parse(data) as Company[] : [];
    }

    getById(id: string): Company | undefined {
        return this.getAll().find(company => company.id === id);
    }

    create(company: Omit<Company, 'id'>): Company {
        const companies = this.getAll();

        const newCompany: Company = {
            ...company,
            id: crypto.randomUUID()
        };

        companies.push(newCompany);
        this.save(companies);

        return newCompany;
    }

    update(id: string, company: Company): void {
        const companies = this.getAll();
        const index = companies.findIndex(item => item.id === id);

        if (index === -1) {
            throw new Error(`Company with id "${id}" not found.`);
        }

        companies[index] = company;

        this.save(companies);
    }

    delete(id: string): void {
        const companies = this.getAll()
            .filter(company => company.id !== id);

        this.save(companies);
    }

    private save(companies: Company[]): void {
        localStorage.setItem(
            this.storageKey,
            JSON.stringify(companies)
        );
    }
}
