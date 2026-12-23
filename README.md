# Dream Dashboard — situs resmi

Halaman pengenalan aplikasi Windows, pratinjau fitur, panduan, dan tautan ke [GitHub Releases](https://github.com/azzambayanhaq/dream-dashboard-releases/releases). Semua tangkapan layar menggunakan data contoh.

## Menjalankan situs

Gunakan Node.js 24 atau lebih baru. Jalankan `npm ci`, lalu `npm run dev` untuk pengembangan. Jalankan `npm test` untuk membangun situs dan memeriksa tampilan di Microsoft Edge dengan Playwright. Gunakan `npm run preview` untuk melihat hasil build.

## Menerbitkan versi baru

Biarkan `release.json` bernilai `null` selama installer publik belum tersedia. Situs akan menampilkan tautan ke daftar rilis.

Setelah installer dan SHA256SUMS.txt tersedia di GitHub Releases, pastikan keduanya dapat diunduh tanpa login. Cocokkan SHA-256 installer dengan checksum yang diterbitkan. Isi `release.json` dengan tiga properti berikut.

- `version` berupa string versi tanpa awalan v, misalnya 2.0.0
- `bytes` berupa bilangan bulat ukuran installer dalam byte
- `hash` berupa string SHA-256 sepanjang 64 karakter heksadesimal

Tag mengikuti format `vX.Y.Z` dan nama berkas mengikuti format `Dream-Dashboard-X.Y.Z-x64-setup.exe`. Jalankan pengujian kembali sebelum deployment. Tautan Masuk dan Buka Web App menuju https://dreamapp.nicedream.my.id secara bawaan. Atur PUBLIC_APP_URL ke origin HTTPS lain saat build untuk lingkungan uji.

## Docker

Jalankan `npm run build` dan `docker compose up -d --build` dari direktori ini. Nginx melayani dist/ melalui port 8088 pada loopback host. Gunakan reverse proxy HTTPS untuk akses publik.
