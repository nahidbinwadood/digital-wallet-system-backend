import { Request, Response } from 'express';
import { CatchAsync } from '../../utils/catchAsync';
import { sendResponse } from '../../utils/sendResponse';
import httpStatusCode from 'http-status-codes';
import { AuthServices } from './auth.service';

// register==>
const register = CatchAsync(async (req: Request, res: Response) => {
  const response = await AuthServices.register(req.body);

  sendResponse(res, {
    success: true,
    statusCode: httpStatusCode.CREATED,
    message: 'Account Created Successfully',
    data: response,
  });
});

// login==>
const login = CatchAsync(async (req: Request, res: Response) => {
  const response = await AuthServices.login(req.body);

  sendResponse(res, {
    success: true,
    statusCode: httpStatusCode.OK,
    message: 'Login Successful !',
    data: response,
  });
});

export const AuthControllers = {
  register,
  login,
};
