import { NextFunction, Request, Response } from 'express';
import httpStatusCode from 'http-status-codes';
import { ZodObject } from 'zod';
import { sendResponse } from '../utils/sendResponse';

export const validateRequest = (zodSchema: ZodObject) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    // throw error if the request body is empty==>
    if (!req.body || Object.keys(req.body).length === 0) {
      return sendResponse(res, {
        success: false,
        statusCode: httpStatusCode.BAD_REQUEST,
        message: 'Request body is empty',
      });
    }

    req.body = await zodSchema.parseAsync(req.body);
    next();
  };
};
