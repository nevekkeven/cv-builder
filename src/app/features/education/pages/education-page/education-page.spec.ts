import { monthDate } from '../../../../common/types/date-range';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { Education } from '../../types';
import { EducationRepository } from '../../services/education-repository';
import { EducationPage } from './education-page';

describe('EducationPage', () => {
  let component: EducationPage;
  let fixture: ComponentFixture<EducationPage>;
  const storedEducations: Education[] = [];
  const repository = {
    getAll: () => storedEducations,
    create: (education: Omit<Education, 'id'>) => {
      const created = { ...education, id: 'education-new' };
      storedEducations.push(created);
      return created;
    },
    update: (id: string, education: Education) => {
      const index = storedEducations.findIndex((item) => item.id === id);
      storedEducations[index] = education;
    },
    delete: (id: string) => {
      const index = storedEducations.findIndex((item) => item.id === id);
      if (index >= 0) {
        storedEducations.splice(index, 1);
      }
    },
  };

  beforeEach(async () => {
    storedEducations.length = 0;
    await TestBed.configureTestingModule({
      imports: [EducationPage, TranslocoTestingModule.forRoot({ langs: { en: {} } })],
      providers: [{ provide: EducationRepository, useValue: repository }],
    }).compileComponents();

    fixture = TestBed.createComponent(EducationPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('creates and updates an education', () => {
    component.startCreating();
    component.saveEducation({
      id: '',
      name: 'Computer science',
      institutionName: 'University of Montreal',
      place: 'Montreal',
      educationPeriod: {
        start: monthDate(2022, '09'),
        end: monthDate(2025, '06'),
      },
    });
    expect(component.educations()).toEqual([
      {
        id: 'education-new',
        name: 'Computer science',
        institutionName: 'University of Montreal',
        place: 'Montreal',
        educationPeriod: {
          start: monthDate(2022, '09'),
          end: monthDate(2025, '06'),
        },
      },
    ]);

    component.startEditing(component.educations()[0]);
    component.saveEducation({ ...component.editingEducation()!, name: 'Updated education' });

    expect(component.educations()[0].name).toBe('Updated education');
  });

  it('deletes an education', () => {
    storedEducations.push({
      id: 'education-1',
      name: 'Computer science',
      institutionName: 'University of Montreal',
      place: 'Montreal',
      educationPeriod: {
        start: monthDate(2022, '09'),
        end: monthDate(2025, '06'),
      },
    });
    component.educations.set([...storedEducations]);

    component.deleteEducation('education-1');

    expect(component.educations()).toEqual([]);
  });
});
