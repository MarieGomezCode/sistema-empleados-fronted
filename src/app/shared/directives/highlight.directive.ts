// src/app/shared/directives/highlight.directive.ts
import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective implements OnInit {
  @Input() appHighlight = '#ffeb3b'; // Color amarillo por defecto
  @Input() highlightOnHover = true;

  constructor(private el: ElementRef) {}

  ngOnInit() {
    if (this.highlightOnHover) {
      this.setupHoverEffect();
    } else {
      this.highlight(this.appHighlight);
    }
  }

  private setupHoverEffect() {
    const element = this.el.nativeElement;
    const originalBackground = element.style.backgroundColor;

    element.addEventListener('mouseenter', () => {
      this.highlight(this.appHighlight);
    });

    element.addEventListener('mouseleave', () => {
      element.style.backgroundColor = originalBackground;
    });
  }

  private highlight(color: string) {
    this.el.nativeElement.style.backgroundColor = color;
  }
}