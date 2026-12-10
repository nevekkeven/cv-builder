import { Component, inject, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { LinkList } from '../../components/link-list/link-list';
import { LinkRepository } from '../../services/link-repository';
import { Link } from '../../types';

@Component({
  imports: [LinkList, TranslocoPipe],
  selector: 'app-link-page',
  templateUrl: './link-page.html',
})
export class LinkPage {
  private readonly repository = inject(LinkRepository);

  links = signal(this.repository.getAll());
  editingLink = signal<Link | null>(null);
  creatingLink = signal(false);

  startCreating(): void {
    this.creatingLink.set(true);
    this.editingLink.set({ id: '', link: '' });
  }

  startEditing(link: Link): void {
    this.creatingLink.set(false);
    this.editingLink.set({ ...link });
  }

  saveLink(link: Link): void {
    const normalized = { ...link, link: link.link.trim() };
    if (!normalized.link) {
      throw new Error('A link must not be empty.');
    }

    if (this.creatingLink()) {
      this.repository.create({ link: normalized.link });
    } else {
      this.repository.update(normalized.id, normalized);
    }

    this.links.set(this.repository.getAll());
    this.editingLink.set(null);
    this.creatingLink.set(false);
  }

  deleteLink(id: string): void {
    this.repository.delete(id);
    this.links.set(this.repository.getAll());
  }

  cancelEditing(): void {
    this.editingLink.set(null);
    this.creatingLink.set(false);
  }
}
