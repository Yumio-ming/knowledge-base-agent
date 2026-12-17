import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';

@Controller()
export default class AuthController {
  @GrpcMethod('AUTH', 'Login')
  login() {}
}