import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { CompanyList } from './company-list';

describe('CompanyList', () => {
  let component: CompanyList;
  let fixture: ComponentFixture<CompanyList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanyList, TranslocoTestingModule.forRoot({ langs: { en: {} } })],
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

  it('replaces the selected company display with CompanyEdit', () => {
    fixture.componentRef.setInput('editingCompany', component.companies()[0]);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-company-edit').length).toBe(1);
    expect(fixture.nativeElement.querySelectorAll('app-company-display').length).toBe(1);
  });

  it('emits requests to add and edit companies', () => {
    let addRequested = false;
    let selectedCompanyId: string | undefined;
    component.createRequested.subscribe(() => {
      addRequested = true;
    });
    component.editRequested.subscribe((company) => {
      selectedCompanyId = company.id;
    });

    const buttons = fixture.nativeElement.querySelectorAll('button');
    buttons[0].click();
    buttons[1].click();

    expect(addRequested).toBe(true);
    expect(selectedCompanyId).toBe('company-1');
  });
});
