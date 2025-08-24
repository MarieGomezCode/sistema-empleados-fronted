// src/app/shared/directives/confirm-click.directive.ts
import { Directive, Input, Output, EventEmitter, HostListener } from '@angular/core';

@Directive({
  selector: '[appConfirmClick]',
  standalone: true
})
export class ConfirmClickDirective {
  @Input() appConfirmClick = '¿Estás seguro?';
  @Input() confirmText = 'Confirmar';
  @Input() cancelText = 'Cancelar';
  
  @Output() confirmed = new EventEmitter<void>();

  @HostListener('click', ['$event'])
  onClick(event: Event) {
    event.preventDefault();
    event.stopPropagation();

    if (confirm(this.appConfirmClick)) {
      this.confirmed.emit();
    }
  }
}