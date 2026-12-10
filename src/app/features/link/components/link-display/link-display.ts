import { Component, input } from '@angular/core';
import { Link } from '../../types';

@Component({
  imports: [],
  selector: 'app-link-display',
  styleUrl: './link-display.scss',
  templateUrl: './link-display.html',
})
export class LinkDisplay {
  item = input.required<Link>();
}
