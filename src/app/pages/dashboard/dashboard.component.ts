import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { Post, Todo, User } from '../../models/user.model';
import { ApiService } from '../../services/api.service';
import { PostService } from '../../services/post.service';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <header class="page-header">
        <h1>🏆 Championship Leaderboard</h1>
        <p>Welcome to the Hot Dog Eating Championship Tracker</p>
      </header>

      <div class="grid">
        <!-- Stats Cards -->
        <div class="card stats-card">
          <div class="card-header">
            <h2 class="card-title">🏃 Competitors</h2>
            <span class="badge badge-success">Registered</span>
          </div>
          <div class="stats-value">{{ userCount }}</div>
          <a routerLink="/users" class="btn btn-secondary">View All Competitors</a>
        </div>

        <div class="card stats-card">
          <div class="card-header">
            <h2 class="card-title">🌭 Contests</h2>
            <span class="badge badge-warning">{{ postCount }} events</span>
          </div>
          <div class="stats-value">{{ postCount }}</div>
          <a routerLink="/posts" class="btn btn-secondary">View All Contests</a>
        </div>

        <div class="card stats-card">
          <div class="card-header">
            <h2 class="card-title">🎯 Hot Dogs Eaten</h2>
            <span
              class="badge"
              [class.badge-success]="completedTodos > 0"
              [class.badge-error]="completedTodos === 0"
            >
              {{ completedTodos }} consumed
            </span>
          </div>
          <div class="stats-value">{{ todoCount }}</div>
          <div class="progress-bar">
            <div class="progress" [style.width.%]="completionRate"></div>
          </div>
        </div>
      </div>

      <!-- Top Competitors Section -->
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">🥇 Top Competitors</h2>
          <button class="btn btn-primary" (click)="refreshUsers()">Refresh</button>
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

        @if (!loading && users.length > 0) {
          <div class="user-list">
            @for (user of users.slice(0, 5); track user.id) {
              <div class="list-item">
                <div class="user-info">
                  <strong>{{ userService.getUserDisplayName(user) }}</strong>
                  <span class="user-email">{{ user.email }}</span>
                </div>
                <span class="badge badge-success">{{ user.company.name }} Team</span>
              </div>
            }
          </div>
        }
      </div>

      <!-- Upcoming Contests Section -->
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">🌭 Upcoming Contests</h2>
          <button class="btn btn-primary" (click)="refreshPosts()">Refresh</button>
        </div>

        @if (postsLoading) {
          <div class="loading">
            <div class="spinner"></div>
            <span>Loading contests...</span>
          </div>
        }

        @if (postsError) {
          <div class="error">{{ postsError }}</div>
        }

        @if (!postsLoading && posts.length > 0) {
          <div class="posts-list">
            @for (post of posts.slice(0, 5); track post.id) {
              <div class="list-item">
                <div class="post-info">
                  <strong>{{ post.title }}</strong>
                  <p class="post-excerpt">{{ post.body | slice: 0 : 100 }}...</p>
                </div>
              </div>
            }
          </div>
        }

        @if (!postsLoading && posts.length === 0 && !postsError) {
          <div class="empty-state">
            <p>No contests found. I'm hungry and this is a problem! 🌭</p>
          </div>
        }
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

      .stats-card {
        text-align: center;
      }

      .stats-value {
        font-size: 3rem;
        font-weight: 700;
        color: #6366f1;
        margin: 1rem 0;
      }

      .user-info,
      .post-info {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }

      .user-email {
        color: #a1a1aa;
        font-size: 0.875rem;
      }

      .post-excerpt {
        color: #a1a1aa;
        font-size: 0.875rem;
        margin-top: 0.25rem;
      }

      .progress-bar {
        height: 8px;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 4px;
        overflow: hidden;
        margin-top: 1rem;
      }

      .progress {
        height: 100%;
        background: linear-gradient(90deg, #6366f1, #8b5cf6);
        border-radius: 4px;
        transition: width 0.3s ease;
      }

      .empty-state {
        text-align: center;
        padding: 2rem;
        color: #a1a1aa;
      }
    `,
  ],
})
export class DashboardComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  users: User[] = [];
  posts: Post[] = [];
  todos: Todo[] = [];

  loading = false;
  error: string | null = null;
  postsLoading = false;
  postsError: string | null = null;

  userCount = 0;
  postCount = 0;
  todoCount = 0;
  completedTodos = 0;

  get completionRate(): number {
    return this.todoCount > 0 ? (this.completedTodos / this.todoCount) * 100 : 0;
  }

  constructor(
    public userService: UserService,
    private postService: PostService,
    private apiService: ApiService,
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadDashboardData(): void {
    this.loading = true;
    this.postsLoading = true;

    // Load users
    this.userService
      .getUsers()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (users) => {
          this.users = users;
          this.userCount = users.length;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Failed to load users';
          this.loading = false;
          console.error('Users error:', err);
        },
      });

    // Load posts - uses the buggy service method
    this.postService
      .loadPosts()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (posts) => {
          this.posts = posts || [];
          this.postCount = this.posts.length;
          this.postsLoading = false;
        },
        error: (err) => {
          this.postsError = 'Failed to load posts';
          this.postsLoading = false;
          console.error('Posts error:', err);
        },
      });

    // Load todos - uses the buggy API service with wrong URL
    this.apiService
      .getTodos()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (todos) => {
          this.todos = todos;
          this.todoCount = todos.length;
          this.completedTodos = todos.filter((t) => t.completed).length;
        },
        error: (err) => {
          console.error('Todos error:', err);
        },
      });
  }

  refreshUsers(): void {
    this.loading = true;
    this.error = null;
    this.userService
      .getUsers()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (users) => {
          this.users = users;
          this.userCount = users.length;
          this.loading = false;
        },
        error: (err) => {
          this.error = 'Failed to refresh users';
          this.loading = false;
        },
      });
  }

  refreshPosts(): void {
    this.postsLoading = true;
    this.postsError = null;
    this.postService
      .loadPosts()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (posts) => {
          this.posts = posts || [];
          this.postCount = this.posts.length;
          this.postsLoading = false;
        },
        error: (err) => {
          this.postsError = 'Failed to refresh posts';
          this.postsLoading = false;
        },
      });
  }
}
