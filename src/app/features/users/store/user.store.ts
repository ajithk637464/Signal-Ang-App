import { Injectable, signal, computed, inject, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserService } from '../services/user.service';
import { User } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class UserStore {
  private readonly userService = inject(UserService);
  private readonly destroyRef = inject(DestroyRef);

  private readonly _users = signal<User[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly users = this._users.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();
  readonly isAdmin = computed(() => this._users().length > 0);
  readonly userCount = computed(() => this._users().length);

  load(): void {
    this._loading.set(true);
    this._error.set(null);
    this.userService.getUsers()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (users) => {
          this._users.set(users);
          this._loading.set(false);
        },
        error: (err) => {
          this._error.set(err?.message ?? 'Failed to load users');
          this._loading.set(false);
        },
      });
  }
}
