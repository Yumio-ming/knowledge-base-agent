import { Controller, Post } from '@nestjs/common';

import AuthService from './auth.service.js';

@Controller('/auth')
export default class AuthController {
  constructor(private readonly authService: AuthService) {}
  @Post('/login')
  login() {
    console.log(111);
    return this.authService.login();
  }
}