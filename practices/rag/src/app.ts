import express, { Express } from 'express';

import { router } from './routes';

export const createApp = (port: number) => {
  const app: Express = express();

  app.use('/rag', router);

  app.listen(port, () => {
    console.log(`server is running on: http://localhost:${port}`);
  });

  return app;
};