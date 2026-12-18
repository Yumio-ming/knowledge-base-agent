import { Controller, Get, Post } from '@nestjs/common';

@Controller('/auth')
export default class AuthController {
  @Get('/login')
  login() {
    console.log(111);
  }
}