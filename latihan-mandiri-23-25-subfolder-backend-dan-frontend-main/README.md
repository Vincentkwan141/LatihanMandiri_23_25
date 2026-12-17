Latihan Penugasan Mandiri Pertemuan 23

Repository ini berisi hasil dari pengerjaan tugas Latihan Penugasan Mandiri Pertemuan 23, yang mencakup:

Melengkapi penggunaan fitur Edit & Hapus pada modul Mahasiswa.

Menambahkan fitur CRUD lengkap (Create, Read, Update, Delete) pada modul Prodi.

👤 Identitas Diri

Nama: Devin Tanjungan

NPM: 2428240003

🛠️ Tech Stack yang Dipilih

Frontend: React (Vite), react-router-dom, dan Axios

Backend: Node.js, Express.js, JWT (jsonwebtoken), dan MongoDB Atlas (mongoose)

🚀 Langkah Menjalankan Project

Ikuti langkah-langkah berikut untuk menjalankan project di perangkat lokal Anda:

1. Clone Repository

Salin atau clone repository ini ke perangkat lokal Anda:

git clone <url-repository-anda>


2. Konfigurasi & Jalankan Backend

Masuk ke folder backend:

cd backend


Salin file .env.example lalu ubah namanya menjadi .env.

Buka file .env, lalu isi link koneksi MongoDB Atlas (beserta username dan password-nya), serta ganti secret token JWT dengan string acak pilihan Anda.

Instal dependencies dan jalankan server backend:

npm install
npm start


(Pastikan server backend sudah berjalan tanpa error sebelum melanjutkan ke langkah berikutnya).

3. Konfigurasi & Jalankan Frontend

Buka terminal baru dan masuk ke folder frontend/react:

cd frontend/react


Salin file .env.example lalu ubah namanya menjadi .env.

Buka file .env dan sesuaikan alamat URL server backend di dalamnya (misalnya http://localhost:3000 jika backend berjalan di port 3000).

Instal dependencies dan jalankan server development frontend:

npm install
npm run dev


Setelah server berjalan, buka link URL lokal (biasanya http://localhost:5173) yang muncul di terminal pada browser Anda.

🔐 Informasi Akses & Akun Demo

Pengunjung umum dapat langsung melihat data Mahasiswa dan Prodi.

Untuk melakukan operasi CRUD (Tambah, Edit, dan Hapus) pada data Mahasiswa maupun Prodi, pengguna diwajibkan untuk Login terlebih dahulu.

Contoh Akun Login:

Username: admin1

Password: admin123