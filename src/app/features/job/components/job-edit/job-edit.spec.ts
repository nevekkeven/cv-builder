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

  it('renders editors for tasks and technologies', () => {
    expect(fixture.nativeElement.querySelectorAll('app-string-list-input').length).toBe(2);
  });
});
