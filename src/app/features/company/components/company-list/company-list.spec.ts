import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CompanyList } from './company-list';

describe('CompanyList', () => {
  let component: CompanyList;
  let fixture: ComponentFixture<CompanyList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanyList],
    }).compileComponents();

    fixture = TestBed.createComponent(CompanyList);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('companies', [
      {
        id: 'company-1',
        name: 'Acme',
        address: {
          street: '1 Main Street',
          city: 'Ottawa',
          zipCode: 'K1A 0B1',
          country: 'Canada',
        },
      },
      {
        id: 'company-2',
        name: 'Globex',
        address: {
          street: '2 Main Street',
          city: 'Toronto',
          zipCode: 'M5H 2N2',
          country: 'Canada',
        },
      },
    ]);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('displays each company using CompanyDisplay', () => {
    const displays = fixture.nativeElement.querySelectorAll('app-company-display');
    const text = fixture.nativeElement.textContent;

    expect(displays.length).toBe(2);
    expect(text).toContain('Acme');
    expect(text).toContain('Globex');
  });
});
