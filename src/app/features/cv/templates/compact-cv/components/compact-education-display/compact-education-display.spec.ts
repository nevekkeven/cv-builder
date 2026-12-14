import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CompactEducationDisplay } from './compact-education-display';

describe('CompactEducationDisplay', () => {
  let component: CompactEducationDisplay;
  let fixture: ComponentFixture<CompactEducationDisplay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompactEducationDisplay],
    }).compileComponents();

    fixture = TestBed.createComponent(CompactEducationDisplay);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
