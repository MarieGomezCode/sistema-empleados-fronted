// src/app/layouts/main-layout/main-layout.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';
import { LoadingService } from '../../core/services/loading.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule, 
    RouterOutlet, 
    HeaderComponent, 
    SidebarComponent,
    LoadingSpinnerComponent
  ],
  template: `
    <div class="app-layout">
      <app-header></app-header>
      
      <div class="layout-body">
        <app-sidebar></app-sidebar>
        
        <main class="main-content">
          <router-outlet></router-outlet>
        </main>
      </div>

      <!-- Loading spinner global -->
      <app-loading-spinner 
        *ngIf="loadingService.loading$ | async"
        [overlay]="true"
        message="Cargando..."
      ></app-loading-spinner>
    </div>
  `,
  styles: [`
    .app-layout {
      min-height: 100vh;
      background: #f8f9fa;
    }

    .layout-body {
      display: flex;
      position: relative;
    }

    .main-content {
      flex: 1;
      margin-left: 250px; /* Ancho del sidebar */
      min-height: calc(100vh - 70px); /* Altura total - header */
      transition: margin-left 0.3s ease;
      padding: 0;
    }

    @media (max-width: 768px) {
      .main-content {
        margin-left: 0;
      }
    }
  `]
})
export class MainLayoutComponent {
  constructor(public loadingService: LoadingService) {}
}