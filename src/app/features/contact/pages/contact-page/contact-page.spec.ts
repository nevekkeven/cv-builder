import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { ContactPage } from './contact-page';

describe('ContactPage', () => {
  let component: ContactPage;
  let fixture: ComponentFixture<ContactPage>;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [ContactPage, TranslocoTestingModule.forRoot({ langs: { en: {} } })],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('starts with an empty form and displays the contact after saving', () => {
    expect(fixture.nativeElement.querySelector('app-contact-edit')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('app-contact-display')).toBeNull();

    component.saveContact({
      firstName: 'Ada',
      lastName: 'Lovelace',
      address: {
        street: '1 Main Street',
        city: 'London',
        zipCode: 'SW1A 1AA',
        country: 'United Kingdom',
      },
      phone: '123456789',
      email: 'ada@example.com',
    });
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('app-contact-edit')).toBeNull();
    expect(fixture.nativeElement.querySelector('app-contact-display')).toBeTruthy();
  });
});
