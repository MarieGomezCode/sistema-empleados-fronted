// src/app/layouts/header/header.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <header class="app-header">
      <div class="header-container">
        <div class="logo-section">
          <i class="fas fa-users-cog"></i>
          <h1>Sistema de Empleados</h1>
        </div>

        <nav class="main-nav">
          <a routerLink="/dashboard" routerLinkActive="active" class="nav-link">
            <i class="fas fa-tachometer-alt"></i>
            Dashboard
          </a>
          <a routerLink="/empleados" routerLinkActive="active" class="nav-link">
            <i class="fas fa-users"></i>
            Empleados
          </a>
          <a routerLink="/departamentos" routerLinkActive="active" class="nav-link">
            <i class="fas fa-building"></i>
            Departamentos
          </a>
        </nav>

        <div class="user-section">
          <div class="user-info">
            <i class="fas fa-user-circle"></i>
            <span>Administrador</span>
          </div>
          <div class="user-menu">
            <button class="menu-button" (click)="toggleUserMenu()">
              <i class="fas fa-chevron-down"></i>
            </button>
            <div class="dropdown-menu" [class.show]="showUserMenu">
              <a href="#" class="dropdown-item">
                <i class="fas fa-user"></i> Perfil
              </a>
              <a href="#" class="dropdown-item">
                <i class="fas fa-cog"></i> Configuración
              </a>
              <hr>
              <a href="#" class="dropdown-item text-danger">
                <i class="fas fa-sign-out-alt"></i> Cerrar Sesión
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  `,
  styles: [`
    .app-header {
      background: #2c3e50;
      color: white;
      padding: 0;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
      position: sticky;
      top: 0;
      z-index: 1000;
    }

    .header-container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
      height: 70px;
    }

    .logo-section {
      display: flex;
      align-items: center;
      gap: 0.75rem;

      i {
        font-size: 1.5rem;
        color: #3498db;
      }

      h1 {
        margin: 0;
        font-size: 1.25rem;
        font-weight: 600;
      }
    }

    .main-nav {
      display: flex;
      gap: 2rem;

      .nav-link {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: #bdc3c7;
        text-decoration: none;
        padding: 0.75rem 1rem;
        border-radius: 6px;
        transition: all 0.2s ease;
        font-weight: 500;

        &:hover {
          color: white;
          background: rgba(255, 255, 255, 0.1);
        }

        &.active {
          color: #3498db;
          background: rgba(52, 152, 219, 0.1);
        }

        i {
          font-size: 0.9rem;
        }
      }
    }

    .user-section {
      display: flex;
      align-items: center;
      gap: 1rem;
      position: relative;

      .user-info {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        color: #bdc3c7;

        i {
          font-size: 1.25rem;
        }
      }

      .user-menu {
        position: relative;

        .menu-button {
          background: none;
          border: none;
          color: #bdc3c7;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 4px;
          transition: color 0.2s ease;

          &:hover {
            color: white;
          }
        }

        .dropdown-menu {
          position: absolute;
          top: 100%;
          right: 0;
          background: white;
          border: 1px solid #dee2e6;
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
          min-width: 180px;
          z-index: 1000;
          display: none;

          &.show {
            display: block;
          }

          .dropdown-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.75rem 1rem;
            color: #495057;
            text-decoration: none;
            font-size: 0.875rem;

            &:hover {
              background: #f8f9fa;
            }

            &.text-danger {
              color: #dc3545;
            }

            i {
              width: 16px;
            }
          }

          hr {
            margin: 0.5rem 0;
            border: none;
            border-top: 1px solid #dee2e6;
          }
        }
      }
    }

    @media (max-width: 768px) {
      .header-container {
        padding: 0 1rem;
      }

      .main-nav {
        display: none; // En móvil se podría implementar un menú hamburguesa
      }

      .user-info span {
        display: none;
      }
    }
  `]
})
export class HeaderComponent {
  showUserMenu = false;

  toggleUserMenu() {
    this.showUserMenu = !this.showUserMenu;
  }
}