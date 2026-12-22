import { createClient } from '@connectrpc/connect';
import { createConnectTransport } from '@connectrpc/connect-node';
import { Provider } from '@nestjs/common';
import { AuthService } from '@yumio/grpc-gen/auth/v1/auth_pb';

export const AUTH_CLIENT = Symbol('AUTH_CLIENT');

export const AuthClientProvider: Provider = {
  provide: AUTH_CLIENT,
  useFactory: () => {
    const transport = createConnectTransport({
      baseUrl: process.env.AUTH_SERVICE_URL || 'http://localhost:10001',
      httpVersion: '1.1',
    });

    return createClient(AuthService, transport);
  },
};