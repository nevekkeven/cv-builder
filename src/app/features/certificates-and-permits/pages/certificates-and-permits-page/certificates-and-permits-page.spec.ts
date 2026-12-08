import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { CertificateAndPermit } from '../../types';
import { CertificateAndPermitRepository } from '../../services/certificate-and-permit-repository';
import { CertificatesAndPermitsPage } from './certificates-and-permits-page';

describe('CertificatesAndPermitsPage', () => {
  let component: CertificatesAndPermitsPage;
  let fixture: ComponentFixture<CertificatesAndPermitsPage>;
  const storedItems: CertificateAndPermit[] = [];
  const repository = {
    getAll: () => storedItems,
    create: (item: Omit<CertificateAndPermit, 'id'>) => {
      const created = { ...item, id: 'item-new' };
      storedItems.push(created);
      return created;
    },
    update: (id: string, item: CertificateAndPermit) => {
      const index = storedItems.findIndex((entry) => entry.id === id);
      storedItems[index] = item;
    },
    delete: (id: string) => {
      const index = storedItems.findIndex((entry) => entry.id === id);
      if (index >= 0) {
        storedItems.splice(index, 1);
      }
    },
  };

  beforeEach(async () => {
    storedItems.length = 0;
    await TestBed.configureTestingModule({
      imports: [
        CertificatesAndPermitsPage,
        TranslocoTestingModule.forRoot({ langs: { en: {} } }),
      ],
      providers: [{ provide: CertificateAndPermitRepository, useValue: repository }],
    }).compileComponents();

    fixture = TestBed.createComponent(CertificatesAndPermitsPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('creates and updates a record', () => {
    component.startCreating();
    component.saveItem({ id: '', name: 'First Aid', date: '2025-03-15' });
    expect(component.items()).toEqual([
      { id: 'item-new', name: 'First Aid', date: '2025-03-15' },
    ]);

    component.startEditing(component.items()[0]);
    component.saveItem({ ...component.editingItem()!, name: 'Advanced First Aid' });

    expect(component.items()[0].name).toBe('Advanced First Aid');
  });

  it('deletes a record', () => {
    storedItems.push({ id: 'item-1', name: 'First Aid', date: '2025-03-15' });
    component.items.set([...storedItems]);

    component.deleteItem('item-1');

    expect(component.items()).toEqual([]);
  });
});
