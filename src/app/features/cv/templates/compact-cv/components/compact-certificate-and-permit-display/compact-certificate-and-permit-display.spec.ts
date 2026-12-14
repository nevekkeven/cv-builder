import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CompactCertificateAndPermitDisplay } from './compact-certificate-and-permit-display';

describe('CompactCertificateAndPermitDisplay', () => {
  let component: CompactCertificateAndPermitDisplay;
  let fixture: ComponentFixture<CompactCertificateAndPermitDisplay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompactCertificateAndPermitDisplay],
    }).compileComponents();

    fixture = TestBed.createComponent(CompactCertificateAndPermitDisplay);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
