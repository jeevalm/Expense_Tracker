export type UserRole = 'admin' | 'user';

export interface User {
  name: 'Rajeev' | 'Nagaraj' | 'Sanket';
  role: UserRole;
  password: string;
}

export const USERS: User[] = [
  {
    name: 'Rajeev',
    role: 'admin',
    password: 'Rajeev@123', // Admin password
  },
  {
    name: 'Nagaraj',
    role: 'user',
    password: 'Nagaraj@123', // User password
  },
  {
    name: 'Sanket',
    role: 'user',
    password: 'Sanket@123', // User password
  },
];
