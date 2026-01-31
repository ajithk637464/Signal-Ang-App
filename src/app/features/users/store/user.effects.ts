import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { UserService } from '../services/user.service';
import * as UsersActions from '../store/users.actions';


@Injectable()
export class UserEffects {
  // Use inject() to ensure these are available immediately
  private actions$ = inject(Actions);
  private userService = inject(UserService);

  loadUsers$ = createEffect(() =>
    this.actions$.pipe(
      ofType(UsersActions.loadUsers),
      switchMap(() =>
        this.userService.getUsers().pipe(
          map(users => UsersActions.loadUsersSuccess({ users })),
          catchError(error => 
            of(UsersActions.loadUsersFailure({ err: error.message }))
          )
        )
      )
    )
  );
  
  // Constructor can now be empty or removed
  constructor() {}
}
