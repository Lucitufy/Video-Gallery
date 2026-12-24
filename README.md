# BGSARYN Videography Gallery
Jalankan: `npm install`, lalu `npm run dev` (buka http://localhost:4321). Rilis: `npm run build`, unggah folder `dist/`.

- `src/data/projects.ts`: data proyek dan Genre Counter. Thumbnail ditaruh di `public/thumbs/`.
- `src/data/site.ts`: URL website utama, email, link profesional.
- `src/layouts/Base.astro`: header, footer, warna, pemutar video (iframe baru dibuat setelah diklik).
- `src/components/Grid.astro`: kartu proyek. `src/pages/`: beranda, kategori, detail.

Belum ada: srcset/WebP otomatis, deteksi embed gagal (diganti link cadangan), uji tampilan di browser.
