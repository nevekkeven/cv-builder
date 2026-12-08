import { Component, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { CertificateAndPermitDisplay } from '../certificate-and-permit-display/certificate-and-permit-display';
import { CertificateAndPermitEdit } from '../certificate-and-permit-edit/certificate-and-permit-edit';
import { CertificateAndPermit } from '../../types';

@Component({
  imports: [CertificateAndPermitDisplay, CertificateAndPermitEdit, TranslocoPipe],
  selector: 'app-certificate-and-permit-list',
  templateUrl: './certificate-and-permit-list.html',
})
export class CertificateAndPermitList {
  items = input.required<CertificateAndPermit[]>();
  editingItem = input<CertificateAndPermit | null>(null);
  creatingItem = input(false);
  createRequested = output<void>();
  editRequested = output<CertificateAndPermit>();
  draftChange = output<CertificateAndPermit>();
  saveRequested = output<CertificateAndPermit>();
  cancelRequested = output<void>();
  deleteRequested = output<string>();

  canSave(item: CertificateAndPermit): boolean {
    return item.name.trim().length > 0 && item.date.length > 0;
  }
}
