import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { Distinction } from '../../types';
import { DistinctionRepository } from '../../services/distinction-repository';
import { DistinctionPage } from './distinction-page';

describe('DistinctionPage', () => {
  let component: DistinctionPage;
  let fixture: ComponentFixture<DistinctionPage>;
  const storedDistinctions: Distinction[] = [];
  const repository = {
    getAll: () => storedDistinctions,
    create: (distinction: Omit<Distinction, 'id'>) => {
      const created = { ...distinction, id: 'distinction-new' };
      storedDistinctions.push(created);
      return created;
    },
    update: (id: string, distinction: Distinction) => {
      const index = storedDistinctions.findIndex((item) => item.id === id);
      storedDistinctions[index] = distinction;
    },
    delete: (id: string) => {
      const index = storedDistinctions.findIndex((item) => item.id === id);
      if (index >= 0) {
        storedDistinctions.splice(index, 1);
      }
    },
  };

  beforeEach(async () => {
    storedDistinctions.length = 0;
    await TestBed.configureTestingModule({
      imports: [DistinctionPage, TranslocoTestingModule.forRoot({ langs: { en: {} } })],
      providers: [{ provide: DistinctionRepository, useValue: repository }],
    }).compileComponents();

    fixture = TestBed.createComponent(DistinctionPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('creates and updates a distinction', () => {
    component.startCreating();
    component.saveDistinction({ id: '', name: { en: 'Award', fr: 'Prix' }, date: '2025-03-15' });
    expect(component.distinctions()).toEqual([
      { id: 'distinction-new', name: { en: 'Award', fr: 'Prix' }, date: '2025-03-15' },
    ]);

    component.startEditing(component.distinctions()[0]);
    component.saveDistinction({
      ...component.editingDistinction()!,
      name: { en: 'Updated award', fr: 'Prix modifié' },
    });

    expect(component.distinctions()[0].name).toEqual({ en: 'Updated award', fr: 'Prix modifié' });
  });

  it('deletes a distinction', () => {
    storedDistinctions.push({
      id: 'distinction-1',
      name: { en: 'Award' },
      date: '2025-03-15',
    });
    component.distinctions.set([...storedDistinctions]);

    component.deleteDistinction('distinction-1');

    expect(component.distinctions()).toEqual([]);
  });
});
