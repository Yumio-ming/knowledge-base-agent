import { Module } from '@nestjs/common';

import { AuthClientProvider } from './auth.client.js';
import AuthController from './auth.controller.js';
import AuthService from './auth.service.js';

@Module({
  imports: [],
  controllers: [AuthController],
  providers: [AuthService, AuthClientProvider],
})
export default class AuthModule {}