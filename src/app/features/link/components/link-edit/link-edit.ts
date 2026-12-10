import { Component, model } from '@angular/core';
import { form, FormField, FormValueControl, readonly, required } from '@angular/forms/signals';
import { TranslocoPipe } from '@jsverse/transloco';
import { Link } from '../../types';

@Component({
  imports: [FormField, TranslocoPipe],
  selector: 'app-link-edit',
  styleUrl: './link-edit.scss',
  templateUrl: './link-edit.html',
})
export class LinkEdit implements FormValueControl<Link> {
  value = model<Link>({
    id: '',
    link: '',
  });

  linkForm = form(this.value, (path) => {
    readonly(path.id);
    required(path.link);
  });
}
