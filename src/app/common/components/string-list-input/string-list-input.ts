import { Component, input, model } from '@angular/core';
import { form, FormField, FormValueControl } from '@angular/forms/signals';
import { TranslocoPipe } from '@jsverse/transloco';
import { TextInput } from '../input/input';

@Component({
  imports: [FormField, TextInput, TranslocoPipe],
  selector: 'app-string-list-input',
  templateUrl: './string-list-input.html',
})
export class StringListInput implements FormValueControl<string[]> {
  legend = input.required<string>();
  itemLabel = input.required<string>();
  value = model<string[]>([]);
  listForm = form(this.value);

  addItem(): void {
    this.value.update((items) => [...items, '']);
  }

  removeItem(index: number): void {
    this.value.update((items) => items.filter((_, itemIndex) => itemIndex !== index));
  }
}
