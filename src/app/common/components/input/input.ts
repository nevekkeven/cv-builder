import {Component, input, model} from '@angular/core';
import {FormValueControl} from '@angular/forms/signals';

@Component({
  imports: [],
  selector: 'app-text-input',
  styleUrl: './input.scss',
  templateUrl: './input.html',
})
export class TextInput implements FormValueControl<string> {
  label = input.required<string>();
  value = model<string>('');
}
