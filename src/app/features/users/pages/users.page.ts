import { Component, OnInit, inject } from '@angular/core';
import { UserStore } from '../store/user.store';

@Component({
  selector: 'app-users-page',
  imports: [],
  templateUrl: './users.page.html',
  styleUrl: './users.page.css',
})
export class UsersPage implements OnInit {
  private readonly store = inject(UserStore);

  readonly users = this.store.users;
  readonly loading = this.store.loading;
  readonly error = this.store.error;

  ngOnInit(): void {
    this.store.load();
  }
}
