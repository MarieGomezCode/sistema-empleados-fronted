// src/app/layouts/sidebar/sidebar.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="sidebar" [class.collapsed]="collapsed">
      <div class="sidebar-header">
        <button class="toggle-button" (click)="toggleSidebar()">
          <i class="fas" [class.fa-bars]="collapsed" [class.fa-times]="!collapsed"></i>
        </button>
        <span *ngIf="!collapsed" class="sidebar-title">Menú</span>
      </div>

      <nav class="sidebar-nav">
        <div class="nav-section">
          <h3 *ngIf="!collapsed" class="section-title">Principal</h3>
          
          <a routerLink="/dashboard" routerLinkActive="active" class="nav-item">
            <i class="fas fa-tachometer-alt"></i>
            <span *ngIf="!collapsed">Dashboard</span>
          </a>

          <a routerLink="/empleados" routerLinkActive="active" class="nav-item">
            <i class="fas fa-users"></i>
            <span *ngIf="!collapsed">Empleados</span>
          </a>

          <a routerLink="/departamentos" routerLinkActive="active" class="nav-item">
            <i class="fas fa-building"></i>
            <span *ngIf="!collapsed">Departamentos</span>
          </a>
        </div>

        <div class="nav-section" *ngIf="!collapsed">
          <h3 class="section-title">Reportes</h3>
          
          <a routerLink="/reportes/empleados" routerLinkActive="active" class="nav-item">
            <i class="fas fa-chart-bar"></i>
            <span>Reporte Empleados</span>
          </a>

          <a routerLink="/reportes/departamentos" routerLinkActive="active" class="nav-item">
            <i class="fas fa-chart-pie"></i>
            <span>Reporte Departamentos</span>
          </a>
        </div>
      </nav>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 250px;
      background: #34495e;
      color: white;
      height: 100vh;
      transition: width 0.3s ease;
      overflow: hidden;
      position: fixed;
      left: 0;
      top: 70px; /* Altura del header */
      z-index: 999;

      &.collapsed {
        width: 60px;
      }
    }

    .sidebar-header {
      padding: 1rem;
      border-bottom: 1px solid #2c3e50;
      display: flex;
      align-items: center;
      justify-content: space-between;

      .toggle-button {
        background: none;
        border: none;
        color: white;
        font-size: 1.1rem;
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 4px;

        &:hover {
          background: rgba(255, 255, 255, 0.1);
        }
      }

      .sidebar-title {
        font-weight: 600;
        font-size: 1.1rem;
      }
    }

    .sidebar-nav {
      padding: 1rem 0;

      .nav-section {
        margin-bottom: 2rem;

        .section-title {
          color: #bdc3c7;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin: 0 0 1rem 1rem;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem 1rem;
          color: #bdc3c7;
          text-decoration: none;
          transition: all 0.2s ease;

          &:hover {
            background: rgba(255, 255, 255, 0.1);
            color: white;
          }

          &.active {
            background: #3498db;
            color: white;
          }

          i {
            width: 20px;
            text-align: center;
            font-size: 1rem;
          }

          span {
            white-space: nowrap;
          }
        }
      }
    }
  `]
})
export class SidebarComponent {
  collapsed = false;

  toggleSidebar() {
    this.collapsed = !this.collapsed;
  }
}