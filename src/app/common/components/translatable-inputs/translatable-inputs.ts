import { Component, input, model } from '@angular/core';
import { FormValueControl } from '@angular/forms/signals';
import { TextInput } from '../input/input';
import type { Translatable, TranslatableLanguage } from '../../types';

const languageNames: Record<TranslatableLanguage, string> = {
  en: 'Anglais',
  fr: 'Français',
};

@Component({
  imports: [TextInput],
  selector: 'app-translatable-inputs',
  styleUrl: './translatable-inputs.scss',
  templateUrl: './translatable-inputs.html',
})
export class TranslatableInputs implements FormValueControl<Translatable> {
  langs = input.required<TranslatableLanguage[]>();
  value = model<Translatable>({});

  languageName(language: TranslatableLanguage): string {
    return languageNames[language];
  }

  updateTranslation(language: TranslatableLanguage, text: string): void {
    this.value.update((translations) => ({
      ...translations,
      [language]: text,
    }));
  }
}
