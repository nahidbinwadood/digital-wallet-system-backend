import { AppError } from '../../errorHelpers/appError';
import { IUser } from '../user/user.interface';
import { User } from '../user/user.model';
import httpStatus from 'http-status-codes';
import { Wallet } from '../wallet/wallet.model';
import { IWallet, WALLET_STATUS } from '../wallet/wallet.interface';
import {
  ITransaction,
  TRANSACTION_INITIATOR,
  TRANSACTION_TYPE,
} from '../transaction/transaction.interface';
import { Transaction } from '../transaction/transaction.model';
import { generateTransactionId } from '../../utils/generate_transaction_id';
import bcrypt from 'bcryptjs';
import { envVars } from '../../config/env.config';
import { generateAuthTokens } from '../../utils/jwt';
import { generateOtp } from '../../utils/generateOtp';

// register==>
const register = async (payload: Partial<IUser>) => {
  const isUserExist = await User.findOne({
    $or: [{ email: payload.email }, { phone: payload.phone }],
  });

  // throw error if the user already exist ==>
  if (isUserExist) {
    throw new AppError(
      httpStatus.CONFLICT,
      'User already exists with this email or phone number'
    );
  }

  // create session==>
  const session = await User.startSession();

  session.startTransaction();
  try {
    // create user==>
    const hashedPassword = await bcrypt.hash(
      payload.password as string,
      Number(envVars.BCRYPT_SALT_ROUND)
    );
    const newUser = await User.create(
      [{ ...payload, password: hashedPassword }],
      { session }
    );

    // create a wallet for the user==>
    const walletPayload: IWallet = {
      user: newUser?.[0]?._id,
      currency: 'BDT',
      balance: 50,
      status: WALLET_STATUS.ACTIVE,
      label: `৳ 50`,
    };

    const userWallet = await Wallet.create([walletPayload], { session });

    // create a transaction for ৳50 initial payment==>
    const txid = generateTransactionId(userWallet[0]?.id);
    const transactionPayload: ITransaction = {
      transactionId: txid,
      type: TRANSACTION_TYPE.INITIAL_BALANCE,
      receiver: newUser?.[0]?._id,
      description: `Initial Balance added ৳50`,
      initiatedBy: TRANSACTION_INITIATOR.SYSTEM,
      destinationWallet: userWallet?.[0]?._id,
    };

    await Transaction.create([transactionPayload], { session });

    // generate otp and send a temporary token==>
    const otp = generateOtp(6);

    console.log({ otp });

    // commit the session==>
    await session.commitTransaction();
    session.endSession();

    const userObj = newUser?.[0]?.toObject();
    delete userObj.password;

    return {
      ...userObj,
    };
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

// register==>
const login = async (payload: Partial<IUser>) => {
  const isUserExist = await User.findOne({ email: payload.email });

  // throw error if the user does not exist ==>
  if (!isUserExist) {
    throw new AppError(httpStatus.NOT_FOUND, 'User not exist with this email');
  }

  const isPasswordMatched = await bcrypt.compare(
    payload.password as string,
    isUserExist.password as string
  );

  // throw error if the password not matched ==>
  if (!isPasswordMatched) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'The email or password is not correct'
    );
  }

  const userObject = isUserExist.toObject();
  delete userObject.password;
  const tokens = generateAuthTokens(userObject);

  return {
    ...userObject,
    tokens,
  };
};

export const AuthServices = {
  register,
  login,
};
