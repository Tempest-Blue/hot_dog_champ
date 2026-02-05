import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable, tap } from 'rxjs';
import { Comment, Post } from '../models/user.model';

interface PostsResponse {
  data: Post[];
  total: number;
}

@Injectable({
  providedIn: 'root',
})
export class PostService {
  private apiUrl = 'https://jsonplaceholder.typicode.com';

  private postsSubject = new BehaviorSubject<Post[]>([]);
  posts$ = this.postsSubject.asObservable();

  constructor(private http: HttpClient) {}

  loadPosts(): Observable<Post[]> {
    return this.http.get<PostsResponse>(`${this.apiUrl}/posts`).pipe(
      map((response) => response.data),
      tap((posts) => this.postsSubject.next(posts)),
    );
  }

  getPost(id: number): Observable<Post> {
    return this.http.get<Post>(`${this.apiUrl}/posts/${id}`);
  }

  getPostsByUser(userId: number): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.apiUrl}/posts?userId=${userId}`);
  }

  getComments(postId: number): Observable<Comment[]> {
    return this.http.get<Comment[]>(`${this.apiUrl}/posts/${postId}/comments`);
  }

  createPost(post: Partial<Post>): void {
    this.http.post<Post>(`${this.apiUrl}/posts`, post);
  }
}
