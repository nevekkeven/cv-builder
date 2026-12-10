import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslatableInputs } from './translatable-inputs';

describe('TranslatableInputs', () => {
  let component: TranslatableInputs;
  let fixture: ComponentFixture<TranslatableInputs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TranslatableInputs] }).compileComponents();

    fixture = TestBed.createComponent(TranslatableInputs);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('langs', ['en', 'fr']);
    await fixture.whenStable();
  });

  it('renders a labeled input for each language and updates its translation', () => {
    const labels = Array.from(
      fixture.nativeElement.querySelectorAll('app-text-input label') as NodeListOf<HTMLLabelElement>,
      (label) => label.textContent?.trim().toLowerCase(),
    );
    expect(labels).toEqual(['anglais', 'français']);

    const inputs = fixture.nativeElement.querySelectorAll('app-text-input input');
    inputs[1].value = 'Bonjour';
    inputs[1].dispatchEvent(new Event('input', { bubbles: true }));

    expect(component.value()).toEqual({ fr: 'Bonjour' });
  });
});
