import { Inject, Injectable, signal } from '@angular/core';
import { BROWSER_STORAGE } from '../storage';
import { User } from '../models/user';
import { AuthResponse } from '../models/auth-response';
import { TripData } from './trip-data';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Authentication {

  private token = signal<string>('');

  constructor(
    @Inject(BROWSER_STORAGE) private storage: globalThis.Storage,
    private tripDataService: TripData
  ) {
    this.token.set(this.storage.getItem('travlr-token') || '');
  }

  authResp: AuthResponse = new AuthResponse();

  // Retrieve the stored JWT
  public getToken(): string {
    return this.token();
  }

  // Save the JWT and update authentication state
  public saveToken(token: string): void {
    this.storage.setItem('travlr-token', token);
    this.token.set(token);
  }

  // Log out and clear authentication state
  public logout(): void {
    this.storage.removeItem('travlr-token');
    this.token.set('');
    this.authResp = new AuthResponse();
  }

  // Decode the JWT payload
  private decodeToken() {
    const token = this.getToken();

    if (!token) {
      return null;
    }

    try {
      const payload = token.split('.')[1]
        .replace(/-/g, '+')
        .replace(/_/g, '/');

      return JSON.parse(atob(payload));
    } catch {
      return null;
    }
  }

  // Check whether the user is logged in
  public isLoggedIn(): boolean {
    const payload = this.decodeToken();

    return !!payload &&
      typeof payload.exp === 'number' &&
      payload.exp > Date.now() / 1000;
  }

  // Retrieve the authenticated user's information
  public getCurrentUser(): User {
    const payload = this.decodeToken();

    if (!payload || !this.isLoggedIn()) {
      return new User();
    }

    return {
      email: payload.email,
      name: payload.name
    };
  }

  // Authenticate an existing user
  public login(user: User, passwd: string): Observable<AuthResponse> {
    return this.tripDataService.login(user, passwd).pipe(
      tap((response: AuthResponse) => {
        this.authResp = response;
        this.saveToken(response.token);
      })
    );
  }

  // Register a new user
  public register(user: User, passwd: string): Observable<AuthResponse> {
    return this.tripDataService.register(user, passwd).pipe(
      tap((response: AuthResponse) => {
        this.authResp = response;
        this.saveToken(response.token);
      })
    );
  }
}