import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { User } from '../entities/user.entity';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() data: Partial<User>) {
    return this.authService.register(data)
  }

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    const { email, password } = body
    return this.authService.login(email, password)
  }
}
