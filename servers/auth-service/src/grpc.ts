import type { ConnectRouter } from '@connectrpc/connect';

import { AuthService } from '@yumio/grpc-gen/auth/v1/auth_pb';

import { auth } from './utils/auth';

export default (router: ConnectRouter) => {
  router.service(AuthService, {
    async login(req) {
      console.log(req);
      const result = await auth.api.signInEmail({
        body: {
          email: req.email,
          password: req.password,
        },
      });
      return {
        token: result.token ?? '',
      };
    },
    async register(req) {
      const result = await auth.api.signUpEmail({
        body: {
          name: '',
          email: req.email,
          password: req.password,
        },
      });
      return {
        token: result.token ?? '',
        user: result.user ?? null,
      };
    },
  });
};