import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import * as UsersActions from '../store/users.actions';
import { selectAllUsers } from '../store/users.selectors';
import { User } from '../store/users.state';

@Component({
  selector: 'app-users-page',
  imports: [CommonModule],
  templateUrl: './users.page.html',
  styleUrl: './users.page.css'
})
export class UsersPage implements OnInit {
  users$!: Observable<User[]>;

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.users$ = this.store.select(selectAllUsers);
    this.store.dispatch(UsersActions.loadUsers());
  }
}
