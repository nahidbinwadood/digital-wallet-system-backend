import { Types } from 'mongoose';

export enum WALLET_STATUS {
  ACTIVE = 'ACTIVE',
  BLOCKED = 'BLOCKED',
}

export interface IWallet {
  id?: string;
  user: Types.ObjectId;
  status: WALLET_STATUS;
  balance: number;
  currency: string;
  createdAt?: Date;
  updatedAt?: Date;
  label: string;
}
