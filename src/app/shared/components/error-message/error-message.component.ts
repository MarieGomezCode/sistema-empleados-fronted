// src/app/shared/components/error-message/error-message.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-error-message',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="error-message-container" [class]="'error-' + type">
      <div class="error-icon">
        <i class="fas" [class]="getIconClass()"></i>
      </div>
      <div class="error-content">
        <h4 *ngIf="title">{{ title }}</h4>
        <p>{{ message }}</p>
        <button *ngIf="showRetry" class="btn-retry" (click)="onRetry()">
          <i class="fas fa-refresh"></i> Reintentar
        </button>
      </div>
    </div>
  `,
  styles: [`
    .error-message-container {
      display: flex;
      align-items: flex-start;
      gap: 1rem;
      padding: 1.5rem;
      border-radius: 8px;
      border-left: 4px solid;

      &.error-error {
        background: #f8d7da;
        border-color: #dc3545;
        color: #721c24;
      }

      &.error-warning {
        background: #fff3cd;
        border-color: #ffc107;
        color: #856404;
      }

      &.error-info {
        background: #d1ecf1;
        border-color: #17a2b8;
        color: #0c5460;
      }
    }

    .error-icon {
      flex-shrink: 0;
      font-size: 1.25rem;
    }

    .error-content {
      flex: 1;

      h4 {
        margin: 0 0 0.5rem 0;
        font-weight: 600;
      }

      p {
        margin: 0 0 1rem 0;
        line-height: 1.4;
      }
    }

    .btn-retry {
      background: transparent;
      border: 1px solid currentColor;
      color: inherit;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.875rem;
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;

      &:hover {
        background: rgba(0, 0, 0, 0.1);
      }
    }
  `]
})
export class ErrorMessageComponent {
  @Input() type: 'error' | 'warning' | 'info' = 'error';
  @Input() title = '';
  @Input() message = '';
  @Input() showRetry = false;

  onRetry() {
    // Emitir evento para que el componente padre maneje el retry
    // En una implementación más completa, usarías @Output()
    window.location.reload();
  }

  getIconClass(): string {
    switch (this.type) {
      case 'error':
        return 'fa-exclamation-circle';
      case 'warning':
        return 'fa-exclamation-triangle';
      case 'info':
        return 'fa-info-circle';
      default:
        return 'fa-exclamation-circle';
    }
  }
}