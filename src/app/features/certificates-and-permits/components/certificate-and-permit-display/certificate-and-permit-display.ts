import { Component, input } from '@angular/core';
import { CertificateAndPermit } from '../../types';

@Component({
  selector: 'app-certificate-and-permit-display',
  templateUrl: './certificate-and-permit-display.html',
})
export class CertificateAndPermitDisplay {
  item = input.required<CertificateAndPermit>();
}
