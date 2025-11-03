import { Injectable, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  // LOGIN
  async login(data: { email: string; password: string }) {
    // Cari user berdasarkan email
    const user = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

    // Jika user tidak ditemukan
    if (!user) {
      throw new BadRequestException('Email tidak ditemukan');
    }

    // Cek password
    const isPasswordValid = await bcrypt.compare(data.password, user.password);
    if (!isPasswordValid) {
      throw new BadRequestException('Password salah');
    }

    // Buat token JWT
    const token = this.jwtService.sign({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    // Response ke client
    return {
      status: 'success',
      message: 'Login berhasil',
      token,
    };
  }
}