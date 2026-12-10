import { Component, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { Link } from '../../types';
import { LinkDisplay } from '../link-display/link-display';
import { LinkEdit } from '../link-edit/link-edit';

@Component({
  imports: [LinkDisplay, LinkEdit, TranslocoPipe],
  selector: 'app-link-list',
  templateUrl: './link-list.html',
})
export class LinkList {
  links = input.required<Link[]>();
  editingLink = input<Link | null>(null);
  creatingLink = input(false);
  createRequested = output<void>();
  editRequested = output<Link>();
  draftChange = output<Link>();
  saveRequested = output<Link>();
  cancelRequested = output<void>();
  deleteRequested = output<string>();

  canSave(link: Link): boolean {
    return link.link.trim().length > 0;
  }
}
