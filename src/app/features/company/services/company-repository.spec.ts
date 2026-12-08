import { TestBed } from '@angular/core/testing';
import { CompanyRepository } from './company-repository';

describe('CompanyRepository', () => {
  let service: CompanyRepository;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CompanyRepository);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
