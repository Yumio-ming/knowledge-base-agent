import { createClient } from '@connectrpc/connect';
import { Inject, Injectable } from '@nestjs/common';
import { type AuthService as GrpcAuthService } from '@yumio/grpc-gen/auth/v1/auth_pb';

import { AUTH_CLIENT } from './auth.client.js';

@Injectable()
export default class AuthService {
  constructor(
    @Inject(AUTH_CLIENT)
    private readonly authClient: ReturnType<typeof createClient<typeof GrpcAuthService>>,
  ) {}

  login() {
    return this.authClient.login({});
  }
}