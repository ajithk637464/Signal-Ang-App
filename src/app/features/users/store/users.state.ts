export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface AppState {
  users: User[];
  currentWorkSpace: string | null;
  isAdmin: boolean | null;
}

export const initialUsersState: AppState = {
  users: [],
  currentWorkSpace: null,
  isAdmin: false
};
