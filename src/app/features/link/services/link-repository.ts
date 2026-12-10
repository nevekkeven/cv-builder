import { Service } from '@angular/core';
import { Link } from '../types';

@Service()
export class LinkRepository {
  private readonly storageKey = 'links';

  getAll(): Link[] {
    const data = localStorage.getItem(this.storageKey);

    return data ? (JSON.parse(data) as Link[]) : [];
  }

  create(link: Omit<Link, 'id'>): Link {
    const links = this.getAll();
    const created: Link = {
      ...link,
      id: crypto.randomUUID(),
    };

    links.push(created);
    this.save(links);
    return created;
  }

  update(id: string, link: Link): void {
    const links = this.getAll();
    const index = links.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error(`Link with id "${id}" not found.`);
    }

    links[index] = link;
    this.save(links);
  }

  delete(id: string): void {
    this.save(this.getAll().filter((item) => item.id !== id));
  }

  private save(links: Link[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(links));
  }
}
