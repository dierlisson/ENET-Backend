export enum UserRole {
  Admin = 'admin',
  Member = 'member',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}
