import { model, Schema } from 'mongoose';
import { IWallet, WALLET_STATUS } from './wallet.interface';
import { schemaTransform } from '../user/user.model';

const walletSchema = new Schema<IWallet>(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: Object.keys(WALLET_STATUS),
      default: WALLET_STATUS.ACTIVE,
    },
    balance: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: 'BDT',
      required: true,
    },
    label: {
      type: String,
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

export const Wallet = model<IWallet>('Wallet', walletSchema);
