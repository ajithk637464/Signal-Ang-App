import { createReducer, on } from "@ngrx/store";
import { initialUsersState } from "./users.state";
import * as UsersActions from '../store/users.actions';

export const usersReducer = createReducer(
    initialUsersState, 
    on(UsersActions.loadUsersSuccess, (state, {users}) => ({
        ...state,
        users: users,
        isAdmin: true,
    }))
);