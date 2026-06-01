import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <header class="topbar">
      <div class="brand">3-Tier CRUD App</div>
      <a routerLink="/products">Products</a>
    </header>
    <main>
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [
    `
      .topbar {
        background: #0f172a;
        color: #fff;
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 14px 22px;
      }

      .brand {
        font-weight: 700;
      }

      a {
        color: #93c5fd;
        text-decoration: none;
      }

      main {
        min-height: calc(100vh - 56px);
        background: #f8fafc;
      }
    `
  ]
})
export class AppComponent {}
