import { ComponentFixture, TestBed } from '@angular/core/testing';
import { JobEditPage } from './job-edit-page';

describe('JobEditPage', () => {
  let component: JobEditPage;
  let fixture: ComponentFixture<JobEditPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JobEditPage],
    }).compileComponents();

    fixture = TestBed.createComponent(JobEditPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
