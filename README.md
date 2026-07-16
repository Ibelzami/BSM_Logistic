# BSM Mandiri Logistic

Aplikasi web hasil implementasi prototype Figma "TA" (Login → Pilih User Role →
Admin/Operator Dashboard → Input Barang → Kirim Barang → Update Status →
Form Surat Jalan).

Dibangun dengan **React + Vite + React Router + Tailwind CSS**. Data saat ini
disimpan di `localStorage` sebagai mock database, sehingga aplikasi bisa langsung
dijalankan tanpa backend — cocok untuk demo skripsi/TA. Struktur kodenya sudah
dipisah rapi (context untuk state, pages untuk tiap layar, components untuk
elemen yang dipakai berulang) sehingga mudah dihubungkan ke backend/API/database
sungguhan nanti.

## Fitur

- **Login & Pilih User Role** — login dengan username/password, memilih role
  Admin atau Operator.
- **Admin**
  - Dashboard daftar barang (Data Barang) dengan pencarian.
  - Input Data Barang (form lengkap + panel kapasitas Zona).
  - Cetak Form Surat Jalan.
- **Operator**
  - Dashboard Kirim Barang.
  - Update Status Barang (Prepared / Shipped / In Delivery / Delivered).
  - Cetak Form Surat Jalan.

## Akun Demo

| Role     | Username   | Password      |
|----------|------------|---------------|
| Admin    | `admin`    | `admin123`    |
| Operator | `operator` | `operator123` |

(Lihat/atur di `src/data/mockData.js`.)

## Menjalankan di Lokal

Pastikan Node.js versi 18+ sudah terpasang.

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

Untuk build produksi:

```bash
npm run build
npm run preview
```

## Struktur Folder

```
src/
├── components/       # komponen UI yang dipakai berulang
│   ├── Navbar.jsx
│   ├── ProtectedRoute.jsx
│   ├── StatusBadge.jsx
│   └── ZonaPanel.jsx
├── context/
│   └── AppContext.jsx   # state auth + data barang/zona (localStorage)
├── data/
│   └── mockData.js       # data awal/mock (ganti dengan API asli nanti)
├── pages/
│   ├── Login.jsx
│   ├── AdminDashboard.jsx
│   ├── InputBarang.jsx
│   ├── OperatorDashboard.jsx
│   ├── UpdateStatus.jsx
│   └── SuratJalan.jsx
├── App.jsx            # routing
├── main.jsx           # entry point
└── index.css
```

## Menghubungkan ke Backend Sungguhan

Semua akses data terpusat di `src/context/AppContext.jsx` (fungsi `login`,
`addBarang`, `updateBarangStatus`, `deleteBarang`, dll). Untuk memakai backend
nyata (mis. Node/Express + PostgreSQL/MySQL, atau Firebase, atau Laravel API):

1. Ganti isi fungsi-fungsi tersebut dengan `fetch`/`axios` ke endpoint API Anda.
2. Simpan token/sesi login (mis. JWT) alih-alih objek user biasa.
3. Hapus penyimpanan ke `localStorage` di `useEffect` (opsional, bisa dipakai
   sebagai cache).

## Upload ke GitHub

Dari root folder proyek ini:

```bash
git init
git add .
git commit -m "Initial commit: BSM Mandiri Logistic"
git branch -M main
git remote add origin https://github.com/<username>/<nama-repo>.git
git push -u origin main
```

Ganti `<username>` dan `<nama-repo>` sesuai repository GitHub Anda.

## Deploy

Proyek ini adalah static site (hasil `npm run build` ada di folder `dist/`),
sehingga bisa langsung di-deploy ke **Vercel**, **Netlify**, atau **GitHub
Pages** tanpa konfigurasi tambahan.
