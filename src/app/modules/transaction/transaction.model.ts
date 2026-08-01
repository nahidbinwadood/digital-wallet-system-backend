import { model, Schema } from 'mongoose';
import {
  ITransaction,
  TRANSACTION_INITIATOR,
  TRANSACTION_TYPE,
} from './transaction.interface';
import { schemaTransform } from '../user/user.model';

const transactionSchema = new Schema<ITransaction>(
  {
    transactionId: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: Object.keys(TRANSACTION_TYPE),
      required: true,
    },
    description: {
      type: String,
    },
    sender: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    receiver: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    initiatedBy: {
      type: String,
      enum: Object.keys(TRANSACTION_INITIATOR),
      required: true,
    },
    sourceWallet: {
      type: Schema.Types.ObjectId,
      ref: 'Wallet',
    },
    destinationWallet: {
      type: Schema.Types.ObjectId,
      ref: 'Wallet',
      required: true,
    },
  },
  {
    versionKey: false,
    timestamps: true,
    toObject: schemaTransform,
    toJSON: schemaTransform,
  }
);

export const Transaction = model<ITransaction>(
  'Transaction',
  transactionSchema
);
