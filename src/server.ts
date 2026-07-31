import { Server } from 'http';
import app from './app';
import { envVars } from './app/config/env.config';
import { connectDb } from './app/db/connect_db';

let server: Server;

const PORT = envVars.PORT;
const NODE_ENV = envVars.NODE_ENV;

const startServer = async () => {
  await connectDb();
  server = app.listen(PORT, () => {
    console.info(`🚀 Server started successfully`);
    console.info(`📡 Listening on port: ${PORT}`);
    console.info(`🌍 Environment: ${NODE_ENV || 'development'}`);
  });
};

(() => {
  startServer();
})();

const gracefulShutdown = (signal: string) => {
  console.log(`${signal} signal received...Server is shutting down`);
  if (server) {
    server.close(() => {
      process.exit(0);
    });
  } else {
    process.exit(0);
  }
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('unhandledRejection', (reason) => {
  console.error('❌ Unhandled Rejection detected, shutting down', reason);
  if (server) {
    server.close(() => process.exit(1));
  } else {
    process.exit(1);
  }
});

process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception detected, shutting down', error);
  process.exit(1);
});
