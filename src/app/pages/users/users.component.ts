import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="container">
      <header class="page-header">
        <h1>🏃 Competitors</h1>
        <p>View and manage championship competitors</p>
      </header>

      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Competitor Registry</h2>
          <div class="search-box">
            <input
              type="text"
              placeholder="Search competitors..."
              [(ngModel)]="searchTerm"
              (input)="onSearch()"
            />
          </div>
        </div>

        @if (loading) {
          <div class="loading">
            <div class="spinner"></div>
            <span>Loading competitors...</span>
          </div>
        }

        @if (error) {
          <div class="error">{{ error }}</div>
        }

        @if (!loading && filteredUsers.length > 0) {
          <div class="users-grid">
            @for (user of filteredUsers; track user.id) {
              <div class="user-card" (click)="selectUser(user)">
                <div class="user-avatar">
                  {{ user.name.charAt(0) }}
                </div>
                <div class="user-details">
                  <h3>{{ userService.getUserDisplayName(user) }}</h3>
                  <p class="username">&#64;{{ user.username }}</p>
                  <p class="email">{{ user.email }}</p>
                  <div class="user-meta">
                    <span class="company">{{ user.company.name }}</span>
                    <span class="city">{{ user.address.city }}</span>
                  </div>
                </div>
              </div>
            }
          </div>
        }

        @if (!loading && filteredUsers.length === 0 && searchTerm) {
          <div class="empty-state">
            <p>No competitors found matching "{{ searchTerm }}"</p>
          </div>
        }
      </div>

      @if (selectedUser) {
        <div class="card user-detail-card">
          <div class="card-header">
            <h2 class="card-title">Competitor Profile</h2>
            <button class="btn btn-secondary" (click)="selectedUser = null">Close</button>
          </div>
          <div class="user-detail">
            <div class="detail-row">
              <label>Full Name:</label>
              <span>{{ selectedUser.name }}</span>
            </div>
            <div class="detail-row">
              <label>Username:</label>
              <span>{{ selectedUser.username }}</span>
            </div>
            <div class="detail-row">
              <label>Email:</label>
              <span>{{ selectedUser.email }}</span>
            </div>
            <div class="detail-row">
              <label>Phone:</label>
              <span>{{ selectedUser.phone }}</span>
            </div>
            <div class="detail-row">
              <label>Website:</label>
              <span>{{ selectedUser.website }}</span>
            </div>
            <div class="detail-row">
              <label>Address:</label>
              <span>{{ selectedUser.address.street }}, {{ selectedUser.address.city }}</span>
            </div>
            <div class="detail-row">
              <label>Team:</label>
              <span>{{ selectedUser.company.name }}</span>
            </div>
          </div>
        </div>
      }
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

      .search-box input {
        width: 250px;
      }

      .users-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        gap: 1rem;
        margin-top: 1rem;
      }

      .user-card {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 12px;
        padding: 1.25rem;
        cursor: pointer;
        transition: all 0.2s ease;
        display: flex;
        gap: 1rem;
      }

      .user-card:hover {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(99, 102, 241, 0.3);
        transform: translateY(-2px);
      }

      .user-avatar {
        width: 48px;
        height: 48px;
        background: linear-gradient(135deg, #6366f1, #8b5cf6);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.25rem;
        font-weight: 600;
        color: white;
        flex-shrink: 0;
      }

      .user-details h3 {
        font-size: 1rem;
        font-weight: 600;
        margin-bottom: 0.25rem;
      }

      .username {
        color: #6366f1;
        font-size: 0.875rem;
        margin-bottom: 0.25rem;
      }

      .email {
        color: #a1a1aa;
        font-size: 0.875rem;
        margin-bottom: 0.5rem;
      }

      .user-meta {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
      }

      .company,
      .city {
        font-size: 0.75rem;
        padding: 0.25rem 0.5rem;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 4px;
        color: #a1a1aa;
      }

      .user-detail-card {
        margin-top: 1.5rem;
      }

      .user-detail {
        display: grid;
        gap: 1rem;
      }

      .detail-row {
        display: flex;
        gap: 1rem;
      }

      .detail-row label {
        width: 120px;
        color: #a1a1aa;
        flex-shrink: 0;
      }

      .empty-state {
        text-align: center;
        padding: 2rem;
        color: #a1a1aa;
      }
    `,
  ],
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  selectedUser: User | null = null;
  searchTerm = '';
  loading = false;
  error: string | null = null;

  constructor(
    public userService: UserService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.filteredUsers = users;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.error = 'Failed to load competitors';
        this.loading = false;
        this.cdr.markForCheck();
      },
    });
  }

  onSearch(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredUsers = this.users.filter(
      (user) =>
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term) ||
        user.username.toLowerCase().includes(term),
    );
  }

  selectUser(user: User): void {
    this.selectedUser = user;
  }
}
