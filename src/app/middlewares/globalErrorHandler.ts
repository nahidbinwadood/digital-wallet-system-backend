import { NextFunction, Request, Response } from 'express';
import httpStatusCode from 'http-status-codes';
import { AppError } from '../errorHelpers/appError';
import { envVars } from '../config/env.config';
import jwt from 'jsonwebtoken';

export interface IErrorSource {
  path: string;
  message: string;
}
export interface IGenericErrorResponse {
  statusCode: number;
  message: string;
  errorSources?: IErrorSource[];
}

const NODE_ENV = envVars.NODE_ENV;

export const globalErrorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = httpStatusCode.BAD_REQUEST;
  let message = 'Something went wrong';

  let errorSources: IErrorSource[] = [];

  switch (true) {
    // App Error==>
    case error instanceof AppError: {
      statusCode = error?.statusCode;
      message = error?.message;
      break;
    }

    // Mongoose errors (duplicate)==>
    case error?.code === 11000: {
      const duplicateValue = Object.values(error?.keyValue)[0];
      statusCode = httpStatusCode.BAD_REQUEST;
      message = `${duplicateValue} already exists`;
      break;
    }

    // Object ID error Id error (Cast Error)=>
    case error?.name === 'CastError': {
      statusCode = httpStatusCode.BAD_REQUEST;
      message = 'Invalid MongoDB ObjectID. Please provide a valid id';
      break;
    }

    // Mongoose Validation Error=>
    case error?.name === 'ValidationError': {
      const err = Object.values(error?.errors);
      const errItems: IErrorSource[] = [];
      err?.forEach((item: any) =>
        errItems?.push({
          path: item?.path,
          message: item?.message,
        })
      );
      errorSources = errItems;
      statusCode = httpStatusCode.BAD_REQUEST;
      message = 'Validation Error';
      break;
    }

    // Zod Validation error==>
    case error?.name === 'ZodError': {
      const errItems: IErrorSource[] = [];
      error?.issues?.forEach((issue: any) =>
        errItems?.push({
          path: issue?.path[issue.path.length - 1],
          message: issue?.message,
        })
      );

      statusCode = httpStatusCode.BAD_REQUEST;
      message = 'Zod Error';
      errorSources = errItems;
      break;
    }

    // ========= JWT ERROR(Token Expiration)=============
    case error instanceof jwt.TokenExpiredError: {
      statusCode = httpStatusCode.UNAUTHORIZED;
      message = 'Session has expired. Please try with a new token';
      break;
    }

    // ========= JWT ERROR(Invalid Token)=============
    case error instanceof jwt.JsonWebTokenError: {
      statusCode = httpStatusCode.UNAUTHORIZED;
      message = 'Invalid token provided.';
      break;
    }

    case error instanceof Error: {
      statusCode = httpStatusCode.INTERNAL_SERVER_ERROR;
      message = error.message || 'Internal Server Error';
      console.log('✓ Handled as Generic Error');
      break;
    }
  }

  // send error messages==>
  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    errorSources,
    ...(NODE_ENV == 'development' ? { error } : {}),
    ...(NODE_ENV == 'development' ? { stack: error?.stack } : {}),
  });
};
