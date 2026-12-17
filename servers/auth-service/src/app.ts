import { expressConnectMiddleware } from '@connectrpc/connect-express';
import { createValidateInterceptor } from '@connectrpc/validate';
import express, { type Express } from 'express';

import routes from './grpc';

export const createServer = () => {
  const app: Express = express();
  app.use(
    expressConnectMiddleware({
      interceptors: [createValidateInterceptor()],
      routes: routes,
    }),
  );
  return app;
};