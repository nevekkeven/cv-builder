import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { AddressEdit } from './address-edit';

describe('AddressEdit', () => {
  let component: AddressEdit;
  let fixture: ComponentFixture<AddressEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddressEdit, TranslocoTestingModule.forRoot({ langs: { en: {} } })],
    }).compileComponents();

    fixture = TestBed.createComponent(AddressEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('synchronizes its address value with the nested text fields', () => {
    component.value.set({
      street: '1 Main Street',
      city: 'Ottawa',
      zipCode: 'K1A 0B1',
      country: 'Canada',
    });
    fixture.detectChanges();

    const streetInput = fixture.nativeElement.querySelector('input');
    expect(streetInput.value).toBe('1 Main Street');

    streetInput.value = '2 Main Street';
    streetInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(component.value().street).toBe('2 Main Street');
  });
});
