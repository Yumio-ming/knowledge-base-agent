import { ConnectRouter } from '@connectrpc/connect';

export default (router: ConnectRouter) => {
  return router.service()
};