import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { AttendanceModule } from './attendance/attendance.module';

@Module({
  imports: [PrismaModule, UsersModule, AuthModule, AttendanceModule],
})
export class AppModule {}
