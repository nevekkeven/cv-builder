import { AfterViewInit, Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appInlineList]',
})
export class InlineList implements AfterViewInit {
  private el = inject(ElementRef);

  private inline(color: string) {
    this.el.nativeElement.style.display = 'flex';
    this.el.nativeElement.style.flexWrap = 'wrap';
    this.el.nativeElement.style.fontSize = '0.9em';
    this.el.nativeElement.style.gap = '0.5rem';

    const children = this.el.nativeElement.querySelectorAll(':scope > *');
    for (let i = 1; i < children.length; i++) {
      const child = children[i];
      child.style.borderInlineStart = `1px solid ${color}`;
      child.style.paddingInlineStart = '0.5rem';
    }
  }

  ngAfterViewInit(): void {
    this.inline('currentColor');
  }
}
