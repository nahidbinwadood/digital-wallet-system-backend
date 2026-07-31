import express, { Application, Request, Response } from 'express';
import { globalErrorHandler } from './app/middlewares/globalErrorHandler';
import { sendResponse } from './app/utils/sendResponse';
import httpStatusCode from 'http-status-codes';
import { notFound } from './app/middlewares/notFound';
import router from './app/router';

const app: Application = express();

app.use(express.json());

// root route==>
app.get('/', (req: Request, res: Response) => {
  sendResponse(res, {
    success: true,
    statusCode: httpStatusCode.OK,
    message: 'The Server is running',
  });
});

// main routes==>
app.use('/api/v1', router);

// not found==>
app.use(notFound);

// global error handler==>
app.use(globalErrorHandler);

export default app;
