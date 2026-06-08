import { Injectable, computed, signal } from '@angular/core';

export type NotificationKind = 'success' | 'error' | 'info' | 'warning';

export interface Notification {
  id: number;
  message: string;
  kind: NotificationKind;
}

@Injectable({ providedIn: 'root' })
export class NotificationStore {
  private _nextId = 0;
  private readonly _notifications = signal<Notification[]>([]);

  readonly notifications = this._notifications.asReadonly();
  readonly count = computed(() => this._notifications().length);
  readonly hasErrors = computed(() =>
    this._notifications().some(n => n.kind === 'error')
  );

  push(message: string, kind: NotificationKind = 'info', durationMs = 4000): void {
    const id = ++this._nextId;
    this._notifications.update(list => [...list, { id, message, kind }]);
    if (durationMs > 0) {
      setTimeout(() => this.dismiss(id), durationMs);
    }
  }

  dismiss(id: number): void {
    this._notifications.update(list => list.filter(n => n.id !== id));
  }

  clear(): void {
    this._notifications.set([]);
  }

  success(message: string, durationMs = 4000): void {
    this.push(message, 'success', durationMs);
  }

  error(message: string, durationMs = 0): void {
    this.push(message, 'error', durationMs);
  }

  info(message: string, durationMs = 4000): void {
    this.push(message, 'info', durationMs);
  }

  warning(message: string, durationMs = 4000): void {
    this.push(message, 'warning', durationMs);
  }
}
