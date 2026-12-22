import { expressConnectMiddleware } from '@connectrpc/connect-express';
import { createValidateInterceptor } from '@connectrpc/validate';
import { toNodeHandler } from 'better-auth/node';
import express, { type Express } from 'express';

import routes from './grpc';
import { auth } from './utils/auth';

export const createServer = () => {
  const app: Express = express();
  app.all('/api/auth/*splat', toNodeHandler(auth) as any);

  app.use(
    express.json(),
    expressConnectMiddleware({
      interceptors: [createValidateInterceptor()],
      routes: routes,
    }),
  );
  return app;
};