import { Component, input } from '@angular/core';
import { CompanyDisplay } from '../company-display/company-display';
import { Company } from '../../types/company';

@Component({
  imports: [CompanyDisplay],
  selector: 'app-company-list',
  styleUrl: './company-list.scss',
  templateUrl: './company-list.html',
})
export class CompanyList {
  companies = input.required<Company[]>();
}
