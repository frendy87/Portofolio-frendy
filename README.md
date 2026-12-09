# Portofolio Frendy

Portofolio responsif menggunakan React, Vite, Tailwind CSS, dan Framer Motion.

## Menjalankan secara lokal

```bash
npm install
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal. Untuk membuat build produksi,
jalankan `npm run build`.

## Mengubah isi

Edit data portofolio pada `src/data.js`. Foto profil Frendy tersimpan di
`public/foto/frendy.jpeg`.

### Menambahkan foto proyek

Simpan foto proyek di folder `public/foto/proyek/`. Proyek sudah memakai nama file
berikut; jika foto belum ada, kartu menampilkan placeholder secara otomatis.

| Proyek | Nama file |
| --- | --- |
| 1/10 Scale RC Drift Car Engineering | `rc-drift-car.jpg` |
| Spectra-Navi | `spectra-navi.jpg` |
| Hybrid Monitoring System | `hybrid-monitoring.jpg` |
| IoT Gas & Fire Detection | `gas-fire-detection.jpg` |
| BLDC Motor Controller | `bldc-motor-controller.jpg` |
| GPS Tracker | `gps-tracker.jpg` |

Format yang disarankan JPG/JPEG atau WebP. PNG juga bisa digunakan. Agar langsung
cocok dengan pengaturan proyek, beri nama file seperti tabel dan gunakan ekstensi
`.jpg`. Jika memakai format lain, ubah ekstensi pada properti `img` proyek yang
sesuai di `src/data.js`. Gunakan foto milikmu sendiri, sebaiknya orientasi landscape
dengan rasio sekitar 16:9.

Contoh path file: `public/foto/proyek/rc-drift-car.jpg`. Di browser, path tersebut
dipanggil sebagai `/foto/proyek/rc-drift-car.jpg`. Jangan taruh foto di `src/` atau
menggunakan path komputer lokal.

Edit teks proyek di `src/data.js` dan ganti data contoh dengan hasil, foto, serta
tautan yang memang bisa dibagikan. Folder Google Drive yang dibagikan bisa dipakai
untuk mengambil foto; untuk mengaksesnya tanpa login, ubah akses berbagi menjadi
“Siapa saja yang memiliki link”.

## Extension VS Code

Extension rekomendasi ada di `.vscode/extensions.json`. Buka bagian Extensions di
VS Code untuk memasang Tailwind CSS IntelliSense, Prettier, dan React snippets.

## Deploy ke Vercel

Push repositori ini ke GitHub, impor repositori melalui Vercel, lalu gunakan
`npm run build` sebagai Build Command dan `dist` sebagai Output Directory.
