import mongoose from 'mongoose';
import { envVars } from '../config/env.config';
import { AppError } from '../errorHelpers/appError';
import httpStatusCode from 'http-status-codes';

const DB_URL = envVars.DB_URL;

export const connectDb = async () => {
  try {
    console.info('🔄 Initializing server...');
    await mongoose.connect(DB_URL, {
      // Serverless pool sizing: each warm instance owns its own pool and
      // Mongoose defaults maxPoolSize to 100, so a few instances can exhaust
      // the Atlas M0 limit of 500 connections with idle sockets alone.
      maxPoolSize: 5,
      minPoolSize: 0,
      maxIdleTimeMS: 10000,
      serverSelectionTimeoutMS: 5000,
    });
  } catch (error) {
    throw new AppError(
      httpStatusCode.BAD_REQUEST,
      'Failed to connect with database'
    );
  }
};


