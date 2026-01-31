import { createFeatureSelector, createSelector } from "@ngrx/store";
import { AppState } from "./users.state";

export const selectUsersState = createFeatureSelector<AppState>('users');
export const selectAllUsers = createSelector(selectUsersState, state => state.users);
