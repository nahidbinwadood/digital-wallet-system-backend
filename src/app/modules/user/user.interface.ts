export enum ROLE {
  USER = 'USER',
  AGENT = 'AGENT',
  ADMIN = 'ADMIN',
}

export enum USER_STATUS {
  ACTIVE = 'ACTIVE',
  BLOCKED = 'BLOCKED',
  INACTIVE = 'INACTIVE',
}

export interface IAuthProvider {
  provider: 'credentials' | 'google';
}

export interface IUser {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: ROLE;
  provider: IAuthProvider;
  address?: string;
  isVerified: boolean;
  isDeleted: boolean;
  status: USER_STATUS;
  photo?: string;
}
