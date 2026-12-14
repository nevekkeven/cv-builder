import { Component, input } from '@angular/core';
import { CertificateAndPermit } from '../../../../../certificates-and-permits/types';

@Component({
  imports: [],
  selector: 'app-compact-certificate-and-permit-display',
  styleUrl: './compact-certificate-and-permit-display.scss',
  templateUrl: './compact-certificate-and-permit-display.html',
})
export class CompactCertificateAndPermitDisplay {
  item = input.required<CertificateAndPermit>();
}
