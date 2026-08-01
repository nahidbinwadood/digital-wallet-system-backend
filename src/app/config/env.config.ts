import { config } from 'dotenv';
import { AppError } from '../errorHelpers/appError';
import httpStatusCode from 'http-status-codes';

config();

interface IEnvVariables {
  PORT: string;
  NODE_ENV: 'development' | 'production';
  DB_URL: string;
  BCRYPT_SALT_ROUND: string;
}

const loadEnvironmentVariables = () => {
  const requiredEnv: (keyof IEnvVariables)[] = [
    'PORT',
    'NODE_ENV',
    'DB_URL',
    'BCRYPT_SALT_ROUND',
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
  };
};

export const envVars = loadEnvironmentVariables();
