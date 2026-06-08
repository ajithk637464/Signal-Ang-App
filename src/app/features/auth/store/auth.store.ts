import { Injectable, computed, effect, signal } from '@angular/core';
import { AuthResponse } from '../../../shared/models/auth.model';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private readonly _session = signal<AuthResponse | null>(null);

  readonly session = this._session.asReadonly();
  readonly isAuthenticated = computed(() => this._session() !== null);
  readonly currentUser = computed(() => this._session()?.user ?? null);
  readonly token = computed(() => this._session()?.token ?? null);

  constructor() {
    const stored = localStorage.getItem('auth_session');
    if (stored) {
      try {
        this._session.set(JSON.parse(stored));
      } catch {
        localStorage.removeItem('auth_session');
      }
    }

    // Sync session changes to localStorage automatically
    effect(() => {
      const session = this._session();
      if (session) {
        localStorage.setItem('auth_session', JSON.stringify(session));
      } else {
        localStorage.removeItem('auth_session');
      }
    });
  }

  login(response: AuthResponse): void {
    this._session.set(response);
  }

  logout(): void {
    this._session.set(null);
  }
}
