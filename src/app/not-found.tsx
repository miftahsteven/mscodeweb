/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Halaman tidak ditemukan (404) | MSCODE",
  description: "Halaman yang Anda cari tidak tersedia. Kembali ke beranda MSCODE untuk melihat layanan, portofolio, dan kontak kami.",
  robots: { index: false, follow: true },
};

const shortcuts = [
  { href: "/#layanan", label: "Layanan", hint: "Software, integrasi sistem, AI" },
  { href: "/#portofolio", label: "Portofolio", hint: "BNPB, DSN-MUI, NaraPeople" },
  { href: "/#founder", label: "Kepemimpinan", hint: "Founder & COO MSCODE" },
  { href: "/#kontak", label: "Hubungi kami", hint: "Konsultasi proyek" },
];

export default function NotFound() {
  return (
    <div className="nf">
      <header className="wrap nf__top">
        <Link href="/" aria-label="MSCODE — kembali ke beranda">
          <img src="/assets/img/logo.webp" alt="MSCODE" width={380} height={120} />
        </Link>
        <Link className="btn btn--primary btn--sm" href="/#kontak">Hubungi Kami</Link>
      </header>

      <main className="wrap nf__main">
        <div>
          <p className="nf__code" aria-hidden="true">404</p>
          <h1>Halaman yang Anda cari tidak ditemukan.</h1>
          <p className="nf__lead">
            Tautan ini mungkin berasal dari situs lama kami, sudah dipindahkan, atau salah ketik. Silakan kembali ke beranda
            atau pilih salah satu bagian di samping.
          </p>
          <div className="nf__cta">
            <Link className="btn btn--primary" href="/">Kembali ke Beranda</Link>
            <a className="btn btn--line" href={`mailto:${site.email}?subject=${encodeURIComponent("Tautan rusak di mscode.id")}`}>
              Laporkan tautan rusak
            </a>
          </div>
        </div>

        <nav className="nf__links" aria-label="Bagian situs MSCODE">
          <h2>Mungkin Anda mencari</h2>
          {shortcuts.map((s) => (
            <Link key={s.href} href={s.href}>
              {s.label}
              <span>{s.hint} →</span>
            </Link>
          ))}
        </nav>
      </main>

      <footer className="wrap nf__foot">© {new Date().getFullYear()} {site.legalName}</footer>
    </div>
  );
}
