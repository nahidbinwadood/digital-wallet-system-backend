import { config } from 'dotenv';
import { AppError } from '../errorHelpers/appError';
import httpStatusCode from 'http-status-codes';

config();

interface IEnvVariables {
  PORT: string;
  NODE_ENV: 'development' | 'production';
  DB_URL: string;
  BCRYPT_SALT_ROUND: string;
  JWT_ACCESS_SECRET: string;
  JWT_ACCESS_EXPIRES: string;
  JWT_REFRESH_SECRET: string;
  JWT_REFRESH_EXPIRES: string;
}

const loadEnvironmentVariables = () => {
  const requiredEnv: (keyof IEnvVariables)[] = [
    'PORT',
    'NODE_ENV',
    'DB_URL',
    'BCRYPT_SALT_ROUND',
    'JWT_ACCESS_SECRET',
    'JWT_ACCESS_EXPIRES',
    'JWT_REFRESH_SECRET',
    'JWT_REFRESH_EXPIRES',
  ];

  requiredEnv.forEach((key) => {
    if (!process.env[key]) {
      throw new AppError(
        httpStatusCode.NOT_FOUND,
        `Missing Environment field ${key}`
      );
    }
  });

  return {
    PORT: process.env.PORT as string,
    NODE_ENV: process.env.PORT as 'development' | 'production',
    DB_URL: process.env.DB_URL as string,
    BCRYPT_SALT_ROUND: process.env.BCRYPT_SALT_ROUND as string,
    JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET as string,
    JWT_ACCESS_EXPIRES: process.env.JWT_ACCESS_EXPIRES as string,
    JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET as string,
    JWT_REFRESH_EXPIRES: process.env.JWT_REFRESH_EXPIRES as string,
  };
};

export const envVars = loadEnvironmentVariables();
