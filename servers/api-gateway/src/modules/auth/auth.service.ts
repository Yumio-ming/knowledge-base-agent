import type { ClientGrpc } from '@nestjs/microservices';

import { Inject, Injectable, OnModuleInit } from '@nestjs/common';

import AuthController from './auth.controller.js';

@Injectable()
export default class AuthService implements OnModuleInit {
  private authController: AuthController;
  constructor(@Inject('AUTH_PACKAGE') private readonly client: ClientGrpc) {}

  onModuleInit() {
    this.authController = this.client.getService<AuthController>('AuthService');
  }

  login() {
    return this.authController.login();
  }
}