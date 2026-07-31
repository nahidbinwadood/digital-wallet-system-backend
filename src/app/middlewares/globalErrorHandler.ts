import { NextFunction, Request, Response } from 'express';
import httpStatusCode from 'http-status-codes';
import { AppError } from '../errorHelpers/appError';
import { envVars } from '../config/env.config';

const NODE_ENV = envVars.NODE_ENV;

export const globalErrorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = httpStatusCode.BAD_REQUEST;
  let message = 'Something went wrong';

  switch (true) {
    // App Error==>
    case error instanceof AppError: {
      statusCode = error?.statusCode;
      message = error?.message;
      break;
    }
  }

  // send error messages==>
  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    ...(NODE_ENV == 'development' ? { error } : {}),
    ...(NODE_ENV == 'development' ? { stack: error?.stack } : {}),
  });
};
