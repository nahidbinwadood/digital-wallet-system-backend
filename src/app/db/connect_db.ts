import mongoose from 'mongoose';
import { envVars } from '../config/env.config';
import { AppError } from '../errorHelpers/appError';
import httpStatusCode from 'http-status-codes';

const DB_URL = envVars.DB_URL;

export const connectDb = async () => {
  try {
    console.info('🔄 Initializing server...');
    await mongoose.connect(DB_URL);
  } catch (error) {
    throw new AppError(
      httpStatusCode.BAD_REQUEST,
      'Failed to connect with database'
    );
  }
};


