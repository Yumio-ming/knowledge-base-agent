import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import path from 'node:path';

import AuthController from './auth.controller.js';
import AuthService from './auth.service.js';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'AUTH_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'auth',
          protoPath: path.join(process.cwd(), '../proto/auth/v1/auth.proto'),
          url: process.env.AUTH_SERVER_URL,
        },
      },
    ]),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export default class AuthModule {}