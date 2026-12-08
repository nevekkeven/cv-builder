import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { StringListInput } from './string-list-input';

describe('StringListInput', () => {
  let component: StringListInput;
  let fixture: ComponentFixture<StringListInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StringListInput, TranslocoTestingModule.forRoot({ langs: { en: {} } })],
    }).compileComponents();

    fixture = TestBed.createComponent(StringListInput);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('legend', 'Tasks');
    fixture.componentRef.setInput('itemLabel', 'Task');
    await fixture.whenStable();
  });

  it('adds and removes string entries', () => {
    component.addItem();
    expect(component.value()).toEqual(['']);

    component.value.set(['First task', 'Second task']);
    component.removeItem(0);

    expect(component.value()).toEqual(['Second task']);
  });
});
