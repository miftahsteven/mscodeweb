# MSCODE — mscode.id

Website company profile PT Mscode Inovasi Digital (versi *new generation*), dibangun dengan Next.js (App Router).

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Struktur

- `src/app/page.tsx` — seluruh konten halaman (layanan, portofolio, pengalaman, founder, kontak)
- `src/app/globals.css` — stylesheet; warna brand `#0048AC`
- `src/app/layout.tsx` — metadata, font Plus Jakarta Sans, favicon
- `src/components/SiteEffects.tsx` — interaksi sisi klien (menu mobile, animasi scroll, counter, formulir kontak)
- `public/assets/img/` — logo, foto, screenshot proyek, logo klien (`clients/`), favicon (`favicon/`)
