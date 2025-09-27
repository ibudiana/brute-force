## sistem-autentikasi

Repository sederhana untuk eksperimen brute‑force / dictionary attack terhadap hash MD5 PIN. Aplikasi CLI ini memberikan beberapa pilihan serangan (plain, salted, salted + KDF 3, dictionary) dan mengukur waktu eksekusi setiap percobaan.

```
Kode ini hanya untuk tujuan pembelajaran / riset di lingkungan yang sah dan dengan izin. MD5 tidak aman untuk menyimpan kata sandi di lingkungan produksi. Jangan gunakan teknik ini untuk menyerang sistem tanpa izin.
```

```bash
npm install
# or
yarn install
# or
pnpm install
```

```bash
npm start
# or
node app.js
```

Cara Kerja / Flow

Jalankan node app.js atau npm start.

Pilih salah satu opsi brute force melalui menu interaktif (inquirer):
Brute Force Plain
Brute Force Unknown Salt
Brute Force Unknown Salt + KDF 3
Dictionary Attack

Aplikasi akan mengeksekusi fungsi terkait dan mengukur waktu eksekusi (timeExecution).
Hasil ditampilkan di console dan disimpan ke array ringkasan (data).
Aplikasi akan menanyakan apakah ingin mencoba lagi; jika tidak, menampilkan console.table(data).

```
=== Aplikasi Brute Force Password ===
Mencoba: 1 + 202345 → c463d89a4bfc839bd51472c40978fc94
Mencoba: 2 + 202345 → 421fd5c4d152e7a57dc02eeda8f14aaf
Waktu eksekusi: 14824 ms, PIN ditemukan: 3 + 202345 → b20f8b0405b88e2b0b50eb3356d34ba7
? Ingin mencoba lagi? Yes
? Pilih jenis brute force: Dictionary Attack
Waktu eksekusi: 1 ms, PIN ditemukan: PIN ditemukan: 202345 → 0110b96270248f746ecca06f1ce09746
? Ingin mencoba lagi? No
┌─────────┬───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│ (index) │ Values │
├─────────┼───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ 0 │ 'Waktu eksekusi Brute Force Plain: 1434 ms, PIN ditemukan: 202345 → 0110b96270248f746ecca06f1ce09746' │
│ 1 │ 'Waktu eksekusi Brute Force Unknown Salt: 12981 ms, PIN ditemukan: 7 + 202345 → 8d4c531eb4b0f54df72aa6839abbeaec' │
│ 2 │ 'Waktu eksekusi Brute Force Unknown Salt + KDF 3: 14824 ms, PIN ditemukan: 3 + 202345 → b20f8b0405b88e2b0b50eb3356d34ba7' │
│ 3 │ 'Waktu eksekusi Brute Force Dictionary Attack: 1 ms, PIN ditemukan: PIN ditemukan: 202345 → 0110b96270248f746ecca06f1ce09746' │
└─────────┴───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┘
```
