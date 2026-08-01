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

export type AUTH_PROVIDER = 'credentials' | 'google';

export interface IUser {
  id: string;
  name: string;
  email: string;
  password?: string;
  phone: string;
  role: ROLE;
  provider: AUTH_PROVIDER;
  address?: string;
  isVerified: boolean;
  isDeleted: boolean;
  status: USER_STATUS;
  picture?: string;
}
