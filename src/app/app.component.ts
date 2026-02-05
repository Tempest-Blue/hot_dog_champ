import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-layout">
      <nav class="sidebar">
        <div class="logo">
          <h1>🌭 Hot Dog Champ</h1>
          <span class="subtitle">Eating Championship</span>
        </div>
        <ul class="nav-links">
          <li>
            <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
              <span class="icon">🏆</span>
              Leaderboard
            </a>
          </li>
          <li>
            <a routerLink="/users" routerLinkActive="active">
              <span class="icon">🏃</span>
              Competitors
            </a>
          </li>
          <li>
            <a routerLink="/posts" routerLinkActive="active">
              <span class="icon">🌭</span>
              Contests
            </a>
          </li>
          <li>
            <a routerLink="/settings" routerLinkActive="active">
              <span class="icon">⚙️</span>
              Settings
            </a>
          </li>
        </ul>
      </nav>
      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [
    `
      .app-layout {
        display: flex;
        min-height: 100vh;
      }

      .sidebar {
        width: 260px;
        background: rgba(0, 0, 0, 0.3);
        border-right: 1px solid rgba(255, 255, 255, 0.1);
        padding: 1.5rem;
        position: fixed;
        height: 100vh;
        overflow-y: auto;
      }

      .logo {
        margin-bottom: 2rem;
        padding-bottom: 1.5rem;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      }

      .logo h1 {
        font-size: 1.5rem;
        font-weight: 700;
        color: #fff;
        margin-bottom: 0.25rem;
      }

      .subtitle {
        font-size: 0.875rem;
        color: #6366f1;
      }

      .nav-links {
        list-style: none;
      }

      .nav-links li {
        margin-bottom: 0.5rem;
      }

      .nav-links a {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.75rem 1rem;
        border-radius: 8px;
        color: #a1a1aa;
        text-decoration: none;
        transition: all 0.2s ease;
      }

      .nav-links a:hover {
        background: rgba(255, 255, 255, 0.05);
        color: #e4e4e7;
      }

      .nav-links a.active {
        background: rgba(99, 102, 241, 0.2);
        color: #818cf8;
      }

      .icon {
        font-size: 1.25rem;
      }

      .main-content {
        flex: 1;
        margin-left: 260px;
        padding: 2rem;
      }
    `,
  ],
})
export class AppComponent {
  title = 'hot-dog-champ';
}
