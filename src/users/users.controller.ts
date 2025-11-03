import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  BadRequestException,
  
} from '@nestjs/common';
import { UsersService } from './users.service';
import { Role } from '@prisma/client';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // 🔹 [POST] /users → Tambah user baru
  @Post()
  async create(
    @Body() data: { name: string; email: string; password: string; role: Role },
  ) {
    try {
      const result = await this.usersService.create(data);
      return result;
    } catch (err) {
      throw new BadRequestException(err.message);
    }
  }

//🔹 [PUT] /users/:id → Update user berdasarkan ID
   @Put(':id')
 async update(
    @Param('id') id: string,
    @Body() data: { name?: string; email?: string; password?: string; role?: Role },
  ) {
    try {
      const result = await this.usersService.update(Number(id), data);
      return result;
    } catch (err) {
      throw new BadRequestException(err.message);
    }
  }

//   // 🔹 [GET] /users → Ambil semua user
//   @Get()
//   async findAll() {
//     try {
//       const result = await this.usersService.findAll();
//       return result;
//     } catch (err) {
//       throw new BadRequestException(err.message);
//     }
//   }

  // 🔹 [GET] /users/:id → Ambil user berdasarkan ID
  @Get(':id')
async findOne(
  @Param('id') id: string,
) {
  try {
    const result = await this.usersService.findOne(Number(id));
    return {
      status: 'success',
      message: 'Pengguna ditemukan',
      data: result,
    };
  } catch (err) {
    throw new BadRequestException(err.message);
  }
}

//   // 🔹 [DELETE] /users/:id → Hapus user berdasarkan ID
//   @Delete(':id')
//   async delete(@Param('id') id: string) {
//     try {
//       const result = await this.usersService.delete(Number(id));
//       return result;
//     } catch (err) {
//       throw new BadRequestException(err.message);
//     }
//   }
}
