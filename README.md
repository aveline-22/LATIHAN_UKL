# 🏫 LATIHAN UKL APLIKASI PRESENSI ONLINE

Project ini merupakan aplikasi **Presensi Sederhana** menggunakan **NestJS + Prisma + MySQL**.

## 📋 Deskripsi
Aplikasi ini digunakan untuk mencatat dan menganalisis tingkat kehadiran siswa atau karyawan.
Fitur-fiturnya meliputi:
- Mencatat kehadiran
- Melihat rekap absensi bulanan
- Melakukan analisis tingkat kehadiran berdasarkan periode dan kategori (misal: jabatan atau kelas)
---

## ⚙️ Endpoint Utama

### 🔹 1. Tambah Kehadiran
- **Endpoint:** `{{baseURL}}/api/auth/login`
- **Method:** `POST`
- **Deskripsi:** `Untuk login pengguna dan menghasilkan token autentikasi.`
- **Request Body dan Response:**
![POST](./image/image2.jpg)

### 🔹 2. Pengelolaan Data Pengguna

  **Menambah Pengguna**
- **Endpoint:** `http://localhost:3002/users`
- **Method:** `POST`
- **Deskripsi:** `Untuk menambahkan data pengguna baru.`
- **Request Body dan Response:**
![POST](./image/image1.jpg)

  **Mengubah Data Pengguna**
- **Endpoint:** `http://localhost:3002/users/1`
- **Method:** `PUT`
- **Deskripsi:** `Untuk mengubah data pengguna.`
- **Request Body dan Response:**
![PUT](./image/image3.jpg)

**Mengambil Data Pengguna**
- **Endpoint:** `http://localhost:3002/users/1`
- **Method:** `GET`
- **Deskripsi:** `Untuk mengambil data pengguna berdasarkan id.`
- **Request Body dan Response:**
![GET](./image/image4.jpg)


### 🔹 3. Pencatatan Presensi
**Melakukan Presensi**
- **Endpoint:** `http://localhost:3002/api/attendance`
- **Method:** `POST`
- **Deskripsi:** `Untuk mencatat kehadiran pengguna pada hari tersebut.`
- **Request Body dan Response:**
![POST](./image/image5.jpg)

**Melihan Riwayat Presensi Pengguna**
- **Endpoint:** `http://localhost:3002/api/attendance/history/1`
- **Method:** `GET`
- **Deskripsi:** `Mengambil riwayat presensi pengguna berdasarkan ID pengguna.`
- **Request Body dan Response:**
![GET](./image/imgae6.jpg)


### 🔹 4. Analisis Kehadiran
**Melihan Rekap Kehadiran Bulanan**
- **Endpoint:** `http://localhost:3002/api/attendance/summary/1`
- **Method:** `GET`
- **Deskripsi:** `Menampilkan rekap kehadiran bulanan pengguna.`
- **Request Body dan Response:**
![GET](./image/image7.jpg)

**Analisis Tingkat Kehadiran Berdasarkan Parameter Tertentu**
- **Endpoint:** `http://localhost:3002/api/attendance/analysis`
- **Method:** `POST`
- **Deskripsi:** `Melakukan analisis tingkat kehadiran pengguna berdasarkan periode waktu dan kategori tertentu.`
- **Request Body dan Response:**
![POST](./image/image7.jpg)



**Code Aveline_XI RPL 1**
**terimakasih**
**♥️**