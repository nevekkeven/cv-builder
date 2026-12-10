import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { SummaryEdit } from './summary-edit';

describe('SummaryEdit', () => {
  let component: SummaryEdit;
  let fixture: ComponentFixture<SummaryEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SummaryEdit, TranslocoTestingModule.forRoot({ langs: { en: {} } })],
    }).compileComponents();

    fixture = TestBed.createComponent(SummaryEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('uses a large textarea and keeps long multiline text', () => {
    const textarea = fixture.nativeElement.querySelector('textarea') as HTMLTextAreaElement;
    expect(textarea.rows).toBe(10);

    const text = `${'A professional summary. '.repeat(30)}\nSecond paragraph.`;
    textarea.value = text;
    textarea.dispatchEvent(new Event('input', { bubbles: true }));

    expect(component.value().text).toBe(text);
  });
});
