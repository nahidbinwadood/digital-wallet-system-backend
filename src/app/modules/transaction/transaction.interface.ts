import { Types } from 'mongoose';

export enum TRANSACTION_TYPE {
  INITIAL_BALANCE = 'INITIAL_BALANCE',
  TOP_UP = 'TOP_UP',
  SEND_MONEY = 'SEND_MONEY',
  CASH_IN = 'CASH_IN',
  CASH_OUT = 'CASH_OUT',
  BOOKING_PAYMENT = 'BOOKING_PAYMENT',
}

export enum TRANSACTION_STATUS {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  REVERSED = 'REVERSED',
}

export enum TRANSACTION_INITIATOR {
  SYSTEM = 'SYSTEM',
  USER = 'USER',
  AGENT = 'AGENT',
  ADMIN = 'ADMIN',
}

export interface ITransaction {
  transactionId: string;
  type: TRANSACTION_TYPE;
  sender?: Types.ObjectId;
  receiver: Types.ObjectId;
  description?: string;
  initiatedBy: TRANSACTION_INITIATOR;
  sourceWallet?: Types.ObjectId;
  destinationWallet: Types.ObjectId;
}
