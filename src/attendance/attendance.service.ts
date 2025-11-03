import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AttendanceService {
  constructor(private prisma: PrismaService) {}

  // ✅ Membuat presensi baru
  async createAttendance(data: {
    user_id: number;
    date: string;
    time: string;
    status: string;
  }) {
    try {
      // Cek apakah user ada
      const user = await this.prisma.user.findUnique({
        where: { id: data.user_id },
      });
      if (!user) {
        throw new BadRequestException('User tidak ditemukan');
      }

      // Cek apakah sudah presensi pada tanggal yang sama
      const existing = await this.prisma.attendance.findFirst({
        where: {
          userId: data.user_id,
          tanggal: new Date(data.date),
        },
      });
      if (existing) {
        throw new BadRequestException('Presensi untuk hari ini sudah tercatat');
      }

      // Simpan presensi baru
      const attendance = await this.prisma.attendance.create({
        data: {
          userId: data.user_id,
          tanggal: new Date(data.date),
          time: data.time, // pastikan di Prisma schema kamu pakai field `waktu` kalau `time` tidak ada
          status: data.status,
        },
      });

      return {
        status: 'success',
        message: 'Presensi berhasil dicatat',
        data: attendance,
      };
    } catch (err) {
      throw new BadRequestException(err.message);
    }
  }

  // ✅ Mendapatkan riwayat presensi user
  async history(user_id: number) {
    try {
      const data = await this.prisma.attendance.findMany({
        where: { userId: user_id },
        orderBy: { tanggal: 'desc' },
      });
      return { status: 'success', data };
    } catch (err) {
      throw new BadRequestException(err.message);
    }
  }

  // ✅ Ringkasan bulanan
  async summary(user_id: number, month: string) {
    const [monthNumber, year] = month.split('-').map(Number);

    // Ambil tanggal awal & akhir bulan
    const startDate = new Date(year, monthNumber - 1, 1);
    const endDate = new Date(year, monthNumber, 0, 23, 59, 59);

    // Ambil semua data attendance user di bulan itu
    const attendances = await this.prisma.attendance.findMany({
      where: {
        userId: user_id,
        tanggal: {
          gte: startDate,
          lte: endDate,
        },
      },
    });

    // Hitung total berdasarkan status
    const summary = {
      hadir: attendances.filter(a => a.status === 'hadir').length,
      izin: attendances.filter(a => a.status === 'izin').length,
      sakit: attendances.filter(a => a.status === 'sakit').length,
      alpa: attendances.filter(a => a.status === 'alpa').length,
    };

    return {
      status: 'success',
      data: {
        user_id,
        month,
        attendance_summary: summary,
      },
    };
  }

//ANALYSIS

async analysis(start_date: string, end_date: string, groupBy: string) {
    // Ambil semua data presensi di rentang waktu tertentu
    const attendances = await this.prisma.attendance.findMany({
      where: {
        tanggal: {
          gte: new Date(start_date),
          lte: new Date(end_date),
        },
      },
      include: {
        user: true,
      },
    });

    if (attendances.length === 0) {
      return {
        status: 'success',
        data: {
          analysis_period: { start_date, end_date },
          grouped_analysis: [],
        },
      };
    }

    // Kelompokkan berdasarkan parameter (misal: role / kelas / jabatan)
    const grouped = attendances.reduce((acc, att) => {
      const groupKey = att.user[groupBy] || 'Unknown';
      if (!acc[groupKey]) {
        acc[groupKey] = { total_users: new Set(), hadir: 0, izin: 0, sakit: 0, alpa: 0, total: 0 };
      }

      acc[groupKey].total_users.add(att.user.id);
      acc[groupKey][att.status] = (acc[groupKey][att.status] || 0) + 1;
      acc[groupKey].total += 1;

      return acc;
    }, {});

    // Format hasil ke bentuk sesuai dokumentasi
    const grouped_analysis = Object.entries(grouped).map(([key, value]: any) => {
      const total = value.total || 1; // hindari pembagian 0
      return {
        group: key,
        total_users: value.total_users.size,
        attendance_rate: {
          hadir_percentage: (value.hadir / total) * 100,
          izin_percentage: (value.izin / total) * 100,
          sakit_percentage: (value.sakit / total) * 100,
          alpa_percentage: (value.alpa / total) * 100,
        },
      };
    });

    return {
      status: 'success',
      data: {
        analysis_period: { start_date, end_date },
        grouped_analysis,
      },
    };
  }
}