import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { CertificateAndPermitList } from './certificate-and-permit-list';

describe('CertificateAndPermitList', () => {
  let fixture: ComponentFixture<CertificateAndPermitList>;
  let component: CertificateAndPermitList;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        CertificateAndPermitList,
        TranslocoTestingModule.forRoot({ langs: { en: {} } }),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CertificateAndPermitList);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('items', [
      { id: 'item-1', name: 'First Aid', date: '2025-03-15' },
      { id: 'item-2', name: 'Work Permit', date: '2026-01-01' },
    ]);
    await fixture.whenStable();
  });

  it('displays records and replaces an edited record with the edit component', () => {
    expect(fixture.nativeElement.querySelectorAll('app-certificate-and-permit-display').length).toBe(2);

    fixture.componentRef.setInput('editingItem', component.items()[0]);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-certificate-and-permit-edit').length).toBe(1);
    expect(fixture.nativeElement.querySelectorAll('app-certificate-and-permit-display').length).toBe(1);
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
    expect(deletedId).toBe('item-1');
  });
});
