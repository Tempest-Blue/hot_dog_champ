import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Comment, Post, User } from '../../models/user.model';
import { PostService } from '../../services/post.service';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <header class="page-header">
        <h1>🌭 Eating Contests</h1>
        <p>Browse and register for hot dog eating contests</p>
      </header>

      <!-- Create Post Form -->
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">Register New Contest</h2>
        </div>
        <form (ngSubmit)="createPost()" class="post-form">
          <div class="form-group">
            <label for="title">Contest Name</label>
            <input
              id="title"
              type="text"
              [(ngModel)]="newPost.title"
              name="title"
              placeholder="Enter contest name"
            />
          </div>
          <div class="form-group">
            <label for="body">Description</label>
            <textarea
              id="body"
              [(ngModel)]="newPost.body"
              name="body"
              rows="4"
              placeholder="Describe the contest rules and details..."
            ></textarea>
          </div>
          <div class="form-group">
            <label for="userId">Host</label>
            <select id="userId" [(ngModel)]="newPost.userId" name="userId">
              <option [ngValue]="null">Select a host</option>
              @for (user of users; track user.id) {
                <option [ngValue]="user.id">{{ user.name }}</option>
              }
            </select>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="!isFormValid()">
            Register Contest
          </button>
          @if (createSuccess) {
            <span class="success-message">Contest registered successfully!</span>
          }
        </form>
      </div>

      <!-- Posts List -->
      <div class="card">
        <div class="card-header">
          <h2 class="card-title">All Contests</h2>
          <button class="btn btn-secondary" (click)="loadPosts()">Refresh</button>
        </div>

        @if (loading) {
          <div class="loading">
            <div class="spinner"></div>
            <span>Loading contests...</span>
          </div>
        }

        @if (error) {
          <div class="error">{{ error }}</div>
        }

        @if (!loading && posts.length > 0) {
          <div class="posts-list">
            @for (post of posts; track post.id) {
              <div class="post-item" (click)="toggleComments(post)">
                <div class="post-header">
                  <h3>{{ post.title }}</h3>
                  <span class="post-author">hosted by Competitor #{{ post.userId }}</span>
                </div>
                <p class="post-body">{{ post.body }}</p>

                @if (selectedPostId === post.id) {
                  <div class="comments-section">
                    <h4>Fan Reactions</h4>
                    @if (commentsLoading) {
                      <div class="loading">
                        <div class="spinner"></div>
                        <span>Loading reactions...</span>
                      </div>
                    }
                    @if (comments.length > 0) {
                      @for (comment of comments; track comment.id) {
                        <div class="comment">
                          <strong>{{ comment.name }}</strong>
                          <span class="comment-email">{{ comment.email }}</span>
                          <p>{{ comment.body }}</p>
                        </div>
                      }
                    }
                  </div>
                }
              </div>
            }
          </div>
        }

        @if (!loading && posts.length === 0 && !error) {
          <div class="empty-state">
            <p>No contests available. There might be an issue with the data! 🌭</p>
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

      .post-form {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      textarea {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 8px;
        padding: 0.75rem 1rem;
        color: #e4e4e7;
        font-size: 1rem;
        width: 100%;
        resize: vertical;
        font-family: inherit;
      }

      textarea:focus {
        outline: none;
        border-color: #6366f1;
      }

      .success-message {
        color: #86efac;
        margin-left: 1rem;
      }

      .posts-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .post-item {
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 12px;
        padding: 1.25rem;
        cursor: pointer;
        transition: all 0.2s ease;
      }

      .post-item:hover {
        background: rgba(255, 255, 255, 0.06);
        border-color: rgba(99, 102, 241, 0.3);
      }

      .post-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 0.75rem;
      }

      .post-header h3 {
        font-size: 1.1rem;
        font-weight: 600;
        text-transform: capitalize;
      }

      .post-author {
        color: #6366f1;
        font-size: 0.875rem;
      }

      .post-body {
        color: #a1a1aa;
        font-size: 0.9rem;
        line-height: 1.6;
      }

      .comments-section {
        margin-top: 1.5rem;
        padding-top: 1rem;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
      }

      .comments-section h4 {
        margin-bottom: 1rem;
        color: #a1a1aa;
      }

      .comment {
        background: rgba(0, 0, 0, 0.2);
        border-radius: 8px;
        padding: 1rem;
        margin-bottom: 0.75rem;
      }

      .comment strong {
        display: block;
        margin-bottom: 0.25rem;
      }

      .comment-email {
        color: #6366f1;
        font-size: 0.8rem;
        display: block;
        margin-bottom: 0.5rem;
      }

      .comment p {
        color: #a1a1aa;
        font-size: 0.875rem;
      }

      .empty-state {
        text-align: center;
        padding: 2rem;
        color: #a1a1aa;
      }
    `,
  ],
})
export class PostsComponent implements OnInit {
  posts: Post[] = [];
  users: User[] = [];
  comments: Comment[] = [];

  selectedPostId: number | null = null;

  loading = false;
  error: string | null = null;
  commentsLoading = false;
  createSuccess = false;

  newPost: Partial<Post> = {
    title: '',
    body: '',
    userId: null as unknown as number,
  };

  constructor(
    private postService: PostService,
    private userService: UserService,
  ) {}

  ngOnInit(): void {
    this.loadPosts();
    this.loadUsers();
  }

  loadPosts(): void {
    this.loading = true;
    this.error = null;

    // This uses the buggy loadPosts method that expects wrong response structure
    this.postService.loadPosts().subscribe({
      next: (posts) => {
        this.posts = posts || [];
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load contests. Check the console for details.';
        this.loading = false;
        console.error('Posts loading error:', err);
      },
    });
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (users) => {
        this.users = users;
      },
      error: (err) => {
        console.error('Failed to load users:', err);
      },
    });
  }

  toggleComments(post: Post): void {
    if (this.selectedPostId === post.id) {
      this.selectedPostId = null;
      this.comments = [];
    } else {
      this.selectedPostId = post.id;
      this.loadComments(post.id);
    }
  }

  loadComments(postId: number): void {
    this.commentsLoading = true;
    this.postService.getComments(postId).subscribe({
      next: (comments) => {
        this.comments = comments;
        this.commentsLoading = false;
      },
      error: (err) => {
        console.error('Failed to load comments:', err);
        this.commentsLoading = false;
      },
    });
  }

  isFormValid(): boolean {
    return !!(this.newPost.title && this.newPost.body && this.newPost.userId);
  }

  createPost(): void {
    if (!this.isFormValid()) return;

    this.postService.createPost(this.newPost);

    this.createSuccess = true;
    this.newPost = { title: '', body: '', userId: null as unknown as number };

    setTimeout(() => {
      this.createSuccess = false;
    }, 3000);
  }
}
