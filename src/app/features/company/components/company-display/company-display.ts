import { Component, input } from '@angular/core';
import { Company } from '../../types/company';

@Component({
  imports: [],
  selector: 'app-company-display',
  styleUrl: './company-display.scss',
  templateUrl: './company-display.html',
})
export class CompanyDisplay {
  company = input.required<Company>();
}
