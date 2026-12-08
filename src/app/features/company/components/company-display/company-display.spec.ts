import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CompanyDisplay } from './company-display';

describe('CompanyDisplay', () => {
  let component: CompanyDisplay;
  let fixture: ComponentFixture<CompanyDisplay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanyDisplay],
    }).compileComponents();

    fixture = TestBed.createComponent(CompanyDisplay);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('company', {
      id: 'company-1',
      name: 'Acme',
      address: {
        street: '1 Main Street',
        city: 'Ottawa',
        zipCode: 'K1A 0B1',
        country: 'Canada',
      },
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('displays the company name and address', () => {
    const text = fixture.nativeElement.textContent;

    expect(text).toContain('Acme');
    expect(text).toContain('1 Main Street');
    expect(text).toContain('Ottawa');
    expect(text).toContain('K1A 0B1');
    expect(text).toContain('Canada');
  });
});
