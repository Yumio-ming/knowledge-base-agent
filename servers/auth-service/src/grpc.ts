import type { ConnectRouter } from '@connectrpc/connect';

import { AuthService } from '../gen/auth/v1/auth_pb';

export default (router: ConnectRouter) => {
  router.service(AuthService, {
    async login(req) {
      console.log(req);
      return {
        token: '',
        refreshToken: '',
      };
    },
  });
};