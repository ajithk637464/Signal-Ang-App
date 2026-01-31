import { Routes } from '@angular/router';
import { provideState } from '@ngrx/store';
import { usersReducer } from './store/users.reducer';
import { UsersPage } from './pages/users.page';

export const USERS_ROUTES: Routes = [
  {
    path: '',
    component: UsersPage,
    providers: [
      provideState('users', usersReducer)
    ]
  }
];