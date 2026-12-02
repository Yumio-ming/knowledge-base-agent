import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import path from 'node:path';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import GlobalModule from './global/global.module.js';
@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'AUTH_SERVICE',
        transport: Transport.GRPC,
        options: {
          package: 'auth',
          protoPath: path.join(process.cwd(), '../proto/auth.proto'),
        },
      },
    ]),
    GlobalModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}