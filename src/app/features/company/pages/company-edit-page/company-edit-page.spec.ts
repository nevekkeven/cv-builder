import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CompanyEditPage } from './company-edit-page';

describe('CompanyEditPage', () => {
  let component: CompanyEditPage;
  let fixture: ComponentFixture<CompanyEditPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanyEditPage],
    }).compileComponents();

    fixture = TestBed.createComponent(CompanyEditPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
