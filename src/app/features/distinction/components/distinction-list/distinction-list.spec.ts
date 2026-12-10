import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { DistinctionList } from './distinction-list';

describe('DistinctionList', () => {
  let fixture: ComponentFixture<DistinctionList>;
  let component: DistinctionList;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DistinctionList, TranslocoTestingModule.forRoot({ langs: { en: {} } })],
    }).compileComponents();

    fixture = TestBed.createComponent(DistinctionList);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('distinctions', [
      { id: 'distinction-1', name: { en: 'Award', fr: 'Prix' }, date: '2025-03-15' },
      { id: 'distinction-2', name: { en: 'Honor', fr: 'Distinction' }, date: '2026-01-01' },
    ]);
    await fixture.whenStable();
  });

  it('displays distinctions and replaces the edited one with the edit component', () => {
    expect(fixture.nativeElement.querySelectorAll('app-distinction-display').length).toBe(2);

    fixture.componentRef.setInput('editingDistinction', component.distinctions()[0]);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-distinction-edit').length).toBe(1);
    expect(fixture.nativeElement.querySelectorAll('app-distinction-display').length).toBe(1);
  });

  it('emits add and delete requests', () => {
    let addRequested = false;
    let deletedId: string | undefined;
    component.createRequested.subscribe(() => {
      addRequested = true;
    });
    component.deleteRequested.subscribe((id) => {
      deletedId = id;
    });

    const buttons = fixture.nativeElement.querySelectorAll('button');
    buttons[0].click();
    buttons[2].click();

    expect(addRequested).toBe(true);
    expect(deletedId).toBe('distinction-1');
  });
});
