import { Response } from 'express';

interface IResponseData<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data?: T;
  meta?: {
    page: number;
    limit: number;
    totalPages: number;
    totalDocs: number;
  };
  error?: any;
}

export const sendResponse = <T>(
  res: Response,
  responseData: IResponseData<T>
) => {
  const { success, statusCode, message, data, meta, error } = responseData;
  res.status(statusCode).json({
    success,
    statusCode,
    message,
    data,
    meta,
    error,
  });
};
