import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { JobEdit } from './job-edit';

describe('JobEdit', () => {
  let component: JobEdit;
  let fixture: ComponentFixture<JobEdit>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobEdit, TranslocoTestingModule.forRoot({ langs: { en: {} } })],
    }).compileComponents();

    fixture = TestBed.createComponent(JobEdit);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('companies', []);
    await fixture.whenStable();
  });

  it('adds and removes task entries', () => {
    component.addTask();
    expect(component.value().tasks).toEqual(['']);
    component.value.update((job) => ({
      ...job,
      tasks: ['First task', 'Second task'],
    }));

    component.removeTask(0);

    expect(component.value().tasks).toEqual(['Second task']);
  });
});
