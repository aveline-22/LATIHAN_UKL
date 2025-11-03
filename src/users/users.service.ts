import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Role, User } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(data: { name: string; email: string; password: string; role: string }) {
    if (!data.email) throw new BadRequestException('Email wajib diisi');

    const existingUser = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) throw new BadRequestException('Email sudah terdaftar');

    const hashedPassword = await bcrypt.hash(data.password, 10);

    // 🔹 pastikan enum dikonversi dengan benar
    let userRole: Role;
    if (data.role.toLowerCase() === 'siswa') userRole = Role.siswa;
    else if (data.role.toLowerCase() === 'karyawan') userRole = Role.karyawan;
    else throw new BadRequestException('Role tidak valid (harus siswa atau karyawan)');

    const user = await this.prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: hashedPassword,
        role: userRole, // ✅ enum asli dari Prisma
      },
    });

    const { password, ...userWithoutPassword } = user;
    return {
      status: 'success',
      message: 'User berhasil dibuat',
      data: userWithoutPassword,
    };
  }


  // 🔹 CREATE USER
//   async create(data: { name: string; email: string; password: string; role: Role }) {
//     if (!data.email) throw new BadRequestException('Email wajib diisi');

//     const existingUser = await this.prisma.user.findUnique({
//       where: { email: data.email },
//     });

//     if (existingUser) {
//       throw new BadRequestException('Email sudah terdaftar');
//     }

//     const hashedPassword = await bcrypt.hash(data.password, 10);

//     const user = await this.prisma.user.create({
//       data: {
//         name: data.name,
//         email: data.email,
//         password: hashedPassword,
//         role: data.role as Role,
//       },
//     });

//     const { password, ...userWithoutPassword } = user;
//     return {
//       status: 'success',
//       message: 'User berhasil dibuat',
//       data: userWithoutPassword,
//     };
//   }

  // 🔹 UPDATE USER
  async update(id: number, data: any) {
    const existingUser = await this.prisma.user.findUnique({ where: { id } });
    if (!existingUser) throw new BadRequestException('User tidak ditemukan');

    // 🔹 Normalisasi role biar sesuai enum Prisma
    let normalizedRole: Role | undefined;
    if (data.role) {
      const roleLower = data.role.toLowerCase();
      if (roleLower === 'siswa') normalizedRole = Role.siswa;
      else if (roleLower === 'karyawan') normalizedRole = Role.karyawan;
      else throw new BadRequestException('Role tidak valid');
    }

    // 🔹 Hash password kalau ada yang baru
    let updatedData: any = {
      name: data.name,
      email: data.email,
      role: normalizedRole,
    };

    if (data.password) {
      updatedData.password = await bcrypt.hash(data.password, 10);
    }

    const updatedUser = await this.prisma.user.update({
      where: { id },
      data: updatedData,
    });

    const { password, ...userWithoutPassword } = updatedUser;
    return {
      status: 'success',
      message: 'User berhasil diperbarui',
      data: userWithoutPassword,
    };
  }



  


  // 🔹 GET USER BY ID
  async findOne(id: number) {
  // Cek apakah user ada
  const user = await this.prisma.user.findUnique({
    where: { id },
  });

  if (!user) {
    throw new BadRequestException('User tidak ditemukan');
  }

  // Jangan tampilkan password ke response
  const { password, ...result } = user;
  return result;
}


//   // 🔹 GET ALL USERS
//   async findAll() {
//     const users = await this.prisma.user.findMany({
//       select: {
//         id: true,
//         name: true,
//         email: true,
//         role: true,
//       },
//     });

//     return {
//       status: 'success',
//       data: users,
//     };
//   }

//   // 🔹 DELETE USER
// async delete(id: number) {
//   const user = await this.prisma.user.findUnique({ where: { id } });
//   if (!user) throw new BadRequestException('User tidak ditemukan');

//   await this.prisma.user.delete({ where: { id } });

//   return {
//     status: 'success',
//     message: 'User berhasil dihapus',
//   };
// }

 }
