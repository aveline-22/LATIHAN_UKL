import { Controller, Post, Get, Param, Body } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { BadRequestException } from '@nestjs/common';
import { CreateAttendanceDto } from './dto/create-attendance.dto';

@Controller('api/attendance')
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) {}

  // [POST] /api/attendance
  @Post()
  async createAttendance(
    @Body()
    data: {
      user_id: number;
      date: string; // format: YYYY-MM-DD
      time: string; // format: HH:MM:SS
      status: string; // contoh: hadir, izin, sakit
    },
  ) {
    try {
      const result = await this.attendanceService.createAttendance(data);
      return {
        status: 'success',
        message: 'Presensi berhasil dicatat',
        data: result,
      };
    } catch (err) {
      throw new BadRequestException(err.message);
    }
  }


  @Get('history/:user_id')
  history(@Param('user_id') user_id: string) {
    return this.attendanceService.history(Number(user_id));
  }

  @Get('summary/:user_id')
  summary(@Param('user_id') user_id: string) {
    const now = new Date();
    const month = `${String(now.getMonth() + 1).padStart(2, '0')}-${now.getFullYear()}`;
    return this.attendanceService.summary(Number(user_id), month);
  }

  @Post('analysis')
analysis(
  @Body()
  body: { start_date: string; end_date: string; groupBy: string },
) {
  return this.attendanceService.analysis(body.start_date, body.end_date, body.groupBy);
}
}
