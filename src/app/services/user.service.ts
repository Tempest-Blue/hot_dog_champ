import { HttpClient } from '@angular/common/http';
import { Injectable, computed, signal } from '@angular/core';
import { Observable, interval, startWith, switchMap } from 'rxjs';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiUrl = 'https://jsonplaceholder.typicode.com';

  private pollingSubscription = interval(5000)
    .pipe(
      startWith(0),
      switchMap(() => this.http.get<User[]>(`${this.apiUrl}/users`)),
    )
    .subscribe((users) => {
      console.log('Polling users...', users.length);
      this._users.set(users);
    });

  private _users = signal<User[]>([]);
  private _selectedUserId = signal<number | null>(null);

  users = computed(() => this._users());
  selectedUser = computed(() => {
    const id = this._selectedUserId();
    return this._users().find((u) => u.id === id) || null;
  });

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/users`);
  }

  getUser(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/users/${id}`);
  }

  selectUser(id: number): void {
    this._selectedUserId.set(id);
  }

  getUserDisplayName(user: any): string {
    return user.fullName || 'Unknown User';
  }
}
