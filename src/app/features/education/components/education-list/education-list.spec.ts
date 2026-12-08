import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { EducationList } from './education-list';

describe('EducationList', () => {
  let fixture: ComponentFixture<EducationList>;
  let component: EducationList;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EducationList, TranslocoTestingModule.forRoot({ langs: { en: {} } })],
    }).compileComponents();

    fixture = TestBed.createComponent(EducationList);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('educations', [
      {
        id: 'education-1',
        name: 'Computer science',
        place: 'Montreal',
        educationPeriod: {
          start: { year: 2022, month: '09' },
          end: { year: 2025, month: '06' },
        },
      },
      {
        id: 'education-2',
        name: 'Mathematics',
        place: 'Quebec',
        educationPeriod: {
          start: { year: 2021, month: '09' },
          end: { year: 2024, month: '06' },
        },
      },
    ]);
    await fixture.whenStable();
  });

  it('displays educations and replaces the edited one with the edit component', () => {
    expect(fixture.nativeElement.querySelectorAll('app-education-display').length).toBe(2);

    fixture.componentRef.setInput('editingEducation', component.educations()[0]);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('app-education-edit').length).toBe(1);
    expect(fixture.nativeElement.querySelectorAll('app-education-display').length).toBe(1);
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
    expect(deletedId).toBe('education-1');
  });
});
