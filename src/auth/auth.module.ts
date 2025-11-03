import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { PrismaModule } from '../prisma/prisma.module';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    PrismaModule,
    UsersModule,
    JwtModule.register({
      secret: 'RAHASIA_SUPER_SECRET', // 🔐 ganti nanti di .env
      signOptions: { expiresIn: '1h' }, // token berlaku 1 jam
    }),
  ],
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}