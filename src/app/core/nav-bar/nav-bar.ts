import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

@Component({
  imports: [RouterLink, TranslocoPipe],
  selector: 'app-nav-bar',
  styleUrl: './nav-bar.scss',
  templateUrl: './nav-bar.html',
})
export class NavBar {
  constructor(private readonly transloco: TranslocoService) {}

  protected get activeLanguage(): string {
    return this.transloco.getActiveLang();
  }

  protected setLanguage(event: Event): void {
    const language = (event.currentTarget as HTMLSelectElement).value;
    if (language === 'en' || language === 'fr') {
      this.transloco.setActiveLang(language);
    }
  }
}
