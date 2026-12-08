import { Component, model } from '@angular/core';
import { form, FormField, FormValueControl, readonly, required } from '@angular/forms/signals';
import { TranslocoPipe } from '@jsverse/transloco';
import { TextInput } from '../../../../common/components/input/input';
import { CertificateAndPermit } from '../../types';

@Component({
  imports: [FormField, TextInput, TranslocoPipe],
  selector: 'app-certificate-and-permit-edit',
  templateUrl: './certificate-and-permit-edit.html',
})
export class CertificateAndPermitEdit implements FormValueControl<CertificateAndPermit> {
  value = model<CertificateAndPermit>({
    id: '',
    name: '',
    date: '',
  });

  itemForm = form(this.value, (path) => {
    readonly(path.id);
    required(path.name);
    required(path.date);
  });
}
