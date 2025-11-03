import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // 🔹 POST /api/auth/login
  @Post('login')
  async login(@Body() data: { email: string; password: string }) {
    try {
      return await this.authService.login(data);
    } catch (err) {
      throw new BadRequestException(err.message);
    }
  }
}


