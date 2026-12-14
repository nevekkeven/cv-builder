import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CompactAwardDisplay } from './compact-award-display';

describe('CompactAwardDisplay', () => {
  let component: CompactAwardDisplay;
  let fixture: ComponentFixture<CompactAwardDisplay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompactAwardDisplay],
    }).compileComponents();

    fixture = TestBed.createComponent(CompactAwardDisplay);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
