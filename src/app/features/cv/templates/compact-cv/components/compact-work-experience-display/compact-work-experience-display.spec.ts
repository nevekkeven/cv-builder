import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CompactWorkExperienceDisplay } from './compact-work-experience-display';

describe('CompactWorkExperience', () => {
  let component: CompactWorkExperienceDisplay;
  let fixture: ComponentFixture<CompactWorkExperienceDisplay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompactWorkExperienceDisplay],
    }).compileComponents();

    fixture = TestBed.createComponent(CompactWorkExperienceDisplay);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
