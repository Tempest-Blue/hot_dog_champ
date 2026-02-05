import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { interval, Subscription } from 'rxjs';

interface Settings {
  theme: 'dark' | 'light';
  notifications: boolean;
  autoRefresh: boolean;
  refreshInterval: number;
  language: string;
}

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <header class="page-header">
        <h1>⚙️ Settings</h1>
        <p>Configure your championship tracker preferences</p>
      </header>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">General Settings</h2>
        </div>

        <div class="settings-form">
          <div class="setting-item">
            <div class="setting-info">
              <label>Theme</label>
              <p>Choose your preferred color theme</p>
            </div>
            <select [(ngModel)]="settings.theme" (change)="saveSettings()">
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </div>

          <div class="setting-item">
            <div class="setting-info">
              <label>Notifications</label>
              <p>Enable or disable notifications</p>
            </div>
            <label class="toggle">
              <input
                type="checkbox"
                [(ngModel)]="settings.notifications"
                (change)="saveSettings()"
              />
              <span class="toggle-slider"></span>
            </label>
          </div>

          <div class="setting-item">
            <div class="setting-info">
              <label>Auto Refresh</label>
              <p>Automatically refresh data at intervals</p>
            </div>
            <label class="toggle">
              <input
                type="checkbox"
                [(ngModel)]="settings.autoRefresh"
                (change)="toggleAutoRefresh()"
              />
              <span class="toggle-slider"></span>
            </label>
          </div>

          @if (settings.autoRefresh) {
            <div class="setting-item">
              <div class="setting-info">
                <label>Refresh Interval (seconds)</label>
                <p>How often to refresh data</p>
              </div>
              <input
                type="number"
                [(ngModel)]="settings.refreshInterval"
                (change)="updateRefreshInterval()"
                min="5"
                max="300"
                style="width: 100px"
              />
            </div>
          }

          <div class="setting-item">
            <div class="setting-info">
              <label>Language</label>
              <p>Select your preferred language</p>
            </div>
            <select [(ngModel)]="settings.language" (change)="saveSettings()">
              <option value="en">English</option>
              <option value="es">Spanish</option>
              <option value="fr">French</option>
              <option value="de">German</option>
            </select>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Debug Information</h2>
        </div>
        <div class="debug-info">
          <div class="debug-item">
            <span class="debug-label">Auto-refresh ticks:</span>
            <span class="debug-value">{{ refreshTicks }}</span>
          </div>
          <div class="debug-item">
            <span class="debug-label">Active subscriptions:</span>
            <span class="debug-value">{{ activeSubscriptions }}</span>
          </div>
          <div class="debug-item">
            <span class="debug-label">Memory warning:</span>
            <span class="debug-value" [class.warning]="refreshTicks > 10">
              {{ refreshTicks > 10 ? 'Potential memory leak detected!' : 'None' }}
            </span>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Danger Zone</h2>
        </div>
        <div class="danger-zone">
          <button class="btn btn-danger" (click)="resetSettings()">Reset All Settings</button>
          <button class="btn btn-danger" (click)="clearCache()">Clear Cache</button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .page-header {
        margin-bottom: 2rem;
      }

      .page-header h1 {
        font-size: 2rem;
        font-weight: 700;
        margin-bottom: 0.5rem;
      }

      .page-header p {
        color: #a1a1aa;
      }

      .settings-form {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
      }

      .setting-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 1rem 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      }

      .setting-item:last-child {
        border-bottom: none;
      }

      .setting-info label {
        font-weight: 500;
        margin-bottom: 0.25rem;
        display: block;
      }

      .setting-info p {
        color: #a1a1aa;
        font-size: 0.875rem;
      }

      .toggle {
        position: relative;
        display: inline-block;
        width: 48px;
        height: 24px;
      }

      .toggle input {
        opacity: 0;
        width: 0;
        height: 0;
      }

      .toggle-slider {
        position: absolute;
        cursor: pointer;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: rgba(255, 255, 255, 0.1);
        transition: 0.3s;
        border-radius: 24px;
      }

      .toggle-slider:before {
        position: absolute;
        content: '';
        height: 18px;
        width: 18px;
        left: 3px;
        bottom: 3px;
        background-color: white;
        transition: 0.3s;
        border-radius: 50%;
      }

      .toggle input:checked + .toggle-slider {
        background-color: #6366f1;
      }

      .toggle input:checked + .toggle-slider:before {
        transform: translateX(24px);
      }

      .debug-info {
        display: flex;
        flex-direction: column;
        gap: 0.75rem;
      }

      .debug-item {
        display: flex;
        justify-content: space-between;
        padding: 0.5rem 0;
      }

      .debug-label {
        color: #a1a1aa;
      }

      .debug-value {
        font-weight: 500;
      }

      .debug-value.warning {
        color: #fca5a5;
      }

      .danger-zone {
        display: flex;
        gap: 1rem;
      }

      .btn-danger {
        background: rgba(239, 68, 68, 0.2);
        color: #fca5a5;
        border: 1px solid rgba(239, 68, 68, 0.3);
      }

      .btn-danger:hover {
        background: rgba(239, 68, 68, 0.3);
      }
    `,
  ],
})
export class SettingsComponent implements OnInit, OnDestroy {
  settings: Settings = {
    theme: 'dark',
    notifications: true,
    autoRefresh: false,
    refreshInterval: 30,
    language: 'en',
  };

  refreshTicks = 0;
  activeSubscriptions = 0;

  private refreshSubscription: Subscription | null = null;
  private subscriptions: Subscription[] = [];

  ngOnInit(): void {
    this.loadSettings();
  }

  ngOnDestroy(): void {
    if (this.refreshSubscription) {
      this.refreshSubscription.unsubscribe();
    }
  }

  loadSettings(): void {
    const saved = localStorage.getItem('app-settings');
    if (saved) {
      try {
        this.settings = { ...this.settings, ...JSON.parse(saved) };
        if (this.settings.autoRefresh) {
          this.startAutoRefresh();
        }
      } catch (e) {
        console.error('Failed to load settings:', e);
      }
    }
  }

  saveSettings(): void {
    localStorage.setItem('app-settings', JSON.stringify(this.settings));
  }

  toggleAutoRefresh(): void {
    this.saveSettings();
    if (this.settings.autoRefresh) {
      this.startAutoRefresh();
    } else {
      this.stopAutoRefresh();
    }
  }

  startAutoRefresh(): void {
    const sub = interval(this.settings.refreshInterval * 1000).subscribe(() => {
      this.refreshTicks++;
      console.log('Auto-refresh tick:', this.refreshTicks);
    });

    this.subscriptions.push(sub);
    this.refreshSubscription = sub;
    this.activeSubscriptions = this.subscriptions.length;
  }

  stopAutoRefresh(): void {
    if (this.refreshSubscription) {
      this.refreshSubscription.unsubscribe();
      this.refreshSubscription = null;
    }
  }

  updateRefreshInterval(): void {
    this.saveSettings();
    if (this.settings.autoRefresh) {
      this.stopAutoRefresh();
      this.startAutoRefresh();
    }
  }

  resetSettings(): void {
    this.settings = {
      theme: 'dark',
      notifications: true,
      autoRefresh: false,
      refreshInterval: 30,
      language: 'en',
    };
    this.saveSettings();
    this.stopAutoRefresh();
    this.refreshTicks = 0;
  }

  clearCache(): void {
    localStorage.clear();
    alert('Cache cleared!');
  }
}
