import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { LinkEdit } from './link-edit';

describe('LinkEdit', () => {
  let component: LinkEdit;
  let fixture: ComponentFixture<LinkEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LinkEdit, TranslocoTestingModule.forRoot({ langs: { en: {} } })],
    }).compileComponents();

    fixture = TestBed.createComponent(LinkEdit);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('edits a URL in a URL input', () => {
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    expect(input.type).toBe('url');

    input.value = 'https://example.com/profile';
    input.dispatchEvent(new Event('input', { bubbles: true }));

    expect(component.value().link).toBe('https://example.com/profile');
  });
});
