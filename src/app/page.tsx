/* eslint-disable @next/next/no-img-element */
import SiteEffects from "@/components/SiteEffects";
import StructuredData from "@/components/StructuredData";

export default function Home() {
  const year = new Date().getFullYear();
  return (
    <>
      <StructuredData />
      <header className="nav" id="top">
        <div className="wrap nav__in">
          <a className="brand" href="#top" aria-label="MSCODE — PT Mscode Inovasi Digital"><img src="/assets/img/logo.webp" alt="MSCODE" width={380} height={120} decoding="async" /></a>
          <nav className="nav__links" id="menu" aria-label="Navigasi utama">
            <a href="#layanan">Layanan</a>
            <a href="#portofolio">Portofolio</a>
            <a href="#pengalaman">Pengalaman</a>
            <a href="#founder">Founder</a>
            <a className="btn btn--primary btn--sm" href="#kontak">Hubungi Kami</a>
          </nav>
          <button className="nav__toggle" aria-label="Buka menu" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button>
        </div>
      </header>

      <main>

      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="wrap hero__grid">
          <div className="hero__copy">
            <p className="kicker">PT Mscode Inovasi Digital</p>
            <h1>Membangun sistem digital untuk institusi yang tidak boleh gagal.</h1>
            <p className="hero__lead">Software engineering, system integration, dan AI integration untuk pemerintahan, perbankan, kesehatan, dan korporasi — didukung pengalaman lebih dari 20 tahun di industri perangkat lunak.</p>
            <div className="hero__cta">
              <a className="btn btn--primary" href="#portofolio">Lihat Portofolio</a>
              <a className="btn btn--line" href="#kontak">Konsultasi Proyek</a>
            </div>
          </div>
          <div className="hero__visual" aria-hidden="true">
            <div className="mosaic">
              <figure className="m m--a"><img src="/assets/img/proj-2.webp" alt="" width={1200} height={559} fetchPriority="high" /><figcaption>BNPB · Rambu Bencana</figcaption></figure>
              <figure className="m m--b"><img src="/assets/img/proj-7.webp" alt="" width={1200} height={559} decoding="async" /><figcaption>DSN-MUI · Amanah</figcaption></figure>
              <figure className="m m--c"><img src="/assets/img/proj-5.webp" alt="" width={1200} height={559} decoding="async" /><figcaption>NaraPeople · HCIS</figcaption></figure>
            </div>
          </div>
        </div>

        <div className="wrap">
          <dl className="stats">
            <div><dt><span data-count="20">20</span>+</dt><dd>Tahun pengalaman di industri perangkat lunak</dd></div>
            <div><dt><span data-count="10">10</span>+</dt><dd>Institusi pemerintah, BUMN, &amp; korporasi</dd></div>
            <div><dt><span data-count="13">13</span>+</dt><dd>Sistem dibangun sejak 2021</dd></div>
            <div><dt><span data-count="5">5</span></dt><dd>Sektor industri yang dilayani</dd></div>
          </dl>
        </div>
      </section>

      {/* ============ CLIENTS ============ */}
      <section className="clients" aria-label="Pengalaman bersama institusi">
        <div className="wrap clients__head">
          <p className="kicker">Pengalaman bersama institusi</p>
          <span>Pemerintahan, lembaga keagamaan, telekomunikasi, korporasi, dan organisasi publik.</span>
        </div>
        <div className="logos">
          <div className="logos__track">
            <ul><li><img src="/assets/img/clients/bnpb.webp" alt="BNPB" width={101} height={128} decoding="async" /></li><li><img src="/assets/img/clients/dsn-mui.webp" alt="Dewan Syariah Nasional MUI" width={128} height={128} decoding="async" /></li><li><img src="/assets/img/clients/kemenkes.webp" alt="Kementerian Kesehatan" width={171} height={128} decoding="async" /></li><li><img src="/assets/img/clients/kemenag.webp" alt="Kementerian Agama RI" width={519} height={128} decoding="async" /></li><li><img src="/assets/img/clients/kemendagri.webp" alt="Kementerian Dalam Negeri" width={102} height={128} decoding="async" /></li><li><img src="/assets/img/clients/indosat.webp" alt="Indosat Ooredoo Hutchison" width={368} height={128} decoding="async" /></li><li><img src="/assets/img/clients/zis-indosat.webp" alt="ZIS Indosat" width={128} height={128} decoding="async" /></li><li><img src="/assets/img/clients/limanara.webp" alt="Limanara" width={552} height={128} decoding="async" /></li><li><img src="/assets/img/clients/arana.webp" alt="Arana" width={607} height={128} decoding="async" /></li><li><img src="/assets/img/clients/pesantren-cendekia-amanah.webp" alt="Pesantren Cendekia Amanah" width={236} height={128} decoding="async" /></li><li><img src="/assets/img/clients/portal-lazia.webp" alt="Portal Lazia" width={306} height={128} decoding="async" /></li><li><img src="/assets/img/clients/mcnid.webp" alt="MCNiD — Muslim Content Network Indonesia" width={136} height={128} decoding="async" /></li><li><img src="/assets/img/clients/recommedia.webp" alt="Recommedia" width={642} height={128} decoding="async" /></li><li><img src="/assets/img/clients/kitasehat.webp" alt="Kita Sehat" width={641} height={128} decoding="async" /></li><li><img src="/assets/img/clients/mytimses.webp" alt="MyTimses" width={161} height={128} decoding="async" /></li></ul>
            <ul aria-hidden="true"><li><img src="/assets/img/clients/bnpb.webp" alt="" width={101} height={128} decoding="async" /></li><li><img src="/assets/img/clients/dsn-mui.webp" alt="" width={128} height={128} decoding="async" /></li><li><img src="/assets/img/clients/kemenkes.webp" alt="" width={171} height={128} decoding="async" /></li><li><img src="/assets/img/clients/kemenag.webp" alt="" width={519} height={128} decoding="async" /></li><li><img src="/assets/img/clients/kemendagri.webp" alt="" width={102} height={128} decoding="async" /></li><li><img src="/assets/img/clients/indosat.webp" alt="" width={368} height={128} decoding="async" /></li><li><img src="/assets/img/clients/zis-indosat.webp" alt="" width={128} height={128} decoding="async" /></li><li><img src="/assets/img/clients/limanara.webp" alt="" width={552} height={128} decoding="async" /></li><li><img src="/assets/img/clients/arana.webp" alt="" width={607} height={128} decoding="async" /></li><li><img src="/assets/img/clients/pesantren-cendekia-amanah.webp" alt="" width={236} height={128} decoding="async" /></li><li><img src="/assets/img/clients/portal-lazia.webp" alt="" width={306} height={128} decoding="async" /></li><li><img src="/assets/img/clients/mcnid.webp" alt="" width={136} height={128} decoding="async" /></li><li><img src="/assets/img/clients/recommedia.webp" alt="" width={642} height={128} decoding="async" /></li><li><img src="/assets/img/clients/kitasehat.webp" alt="" width={641} height={128} decoding="async" /></li><li><img src="/assets/img/clients/mytimses.webp" alt="" width={161} height={128} decoding="async" /></li></ul>
          </div>
        </div>
      </section>

      {/* ============ SERVICES (40%) ============ */}
      <section className="section" id="layanan">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <div>
              <p className="kicker">Layanan</p>
              <h2>Solusi menyeluruh dari perencanaan hingga operasional.</h2>
            </div>
            <p>Kami bekerja sebagai mitra teknologi jangka panjang: memahami proses bisnis, merancang arsitektur, membangun, mengintegrasikan, dan memastikan sistem berjalan andal setelah rilis.</p>
          </div>

          <div className="services">
            <article className="svc">
              <div className="svc__ico"><svg viewBox="0 0 24 24"><path d="M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16"/></svg></div>
              <h3>Software Engineering</h3>
              <p>Pengembangan aplikasi web dan mobile kelas enterprise yang aman, skalabel, dan mudah dipelihara.</p>
              <ul><li>Aplikasi web &amp; portal</li><li>Aplikasi mobile Android/iOS</li><li>Dasbor &amp; sistem back-office</li></ul>
            </article>
            <article className="svc">
              <div className="svc__ico"><svg viewBox="0 0 24 24"><rect x="2" y="3" width="8" height="7" rx="1.5"/><rect x="14" y="14" width="8" height="7" rx="1.5"/><path d="M6 10v4a3 3 0 003 3h5M18 14v-4a3 3 0 00-3-3h-5"/></svg></div>
              <h3>System Integration</h3>
              <p>Menghubungkan sistem yang sudah ada, layanan pihak ketiga, dan proses lintas unit menjadi satu alur data.</p>
              <ul><li>Desain &amp; integrasi API</li><li>Tanda tangan elektronik (HSM, Root CA)</li><li>Integrasi WhatsApp &amp; peta</li></ul>
            </article>
            <article className="svc">
              <div className="svc__ico"><svg viewBox="0 0 24 24"><path d="M12 2l2.2 5.8L20 10l-5.8 2.2L12 18l-2.2-5.8L4 10l5.8-2.2z"/><path d="M19 16l.9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9z"/></svg></div>
              <h3>AI Integration</h3>
              <p>Menerapkan AI pada alur kerja nyata dengan kontrol data dan hak akses yang jelas.</p>
              <ul><li>Pencarian bahasa alami</li><li>Asisten analitik data</li><li>Otomasi percakapan</li></ul>
            </article>
            <article className="svc">
              <div className="svc__ico"><svg viewBox="0 0 24 24"><path d="M4 20h16M6 16V9M10 16V5M14 16v-6M18 16V8"/></svg></div>
              <h3>Digital Transformation</h3>
              <p>Digitalisasi proses manual menjadi sistem terukur, didukung infrastruktur cloud dan DevOps.</p>
              <ul><li>HRIS, persuratan, &amp; e-procurement</li><li>Docker, Kubernetes, CI/CD</li><li>Pendampingan &amp; pemeliharaan</li></ul>
            </article>
          </div>

          <div className="method">
            <div className="method__head">
              <h3>Metodologi kerja</h3>
              <p>Agile/Scrum dengan Certified Scrum Master, didukung design thinking dan code review.</p>
            </div>
            <ol>
              <li><b>01</b><span>Discovery</span><small>Analisis proses &amp; kebutuhan</small></li>
              <li><b>02</b><span>Arsitektur</span><small>Desain sistem, data, keamanan</small></li>
              <li><b>03</b><span>Pengembangan</span><small>Sprint, review, CI/CD</small></li>
              <li><b>04</b><span>Operasional</span><small>Deployment &amp; dukungan</small></li>
            </ol>
          </div>

          <div className="tech">
            <span>Teknologi utama</span>
            <ul><li>Next.js</li><li>React</li><li>React Native</li><li>Node.js</li><li>Prisma</li><li>Laravel</li><li>PostgreSQL</li><li>MySQL</li><li>MongoDB</li><li>Firebase</li><li>Docker</li><li>Kubernetes</li><li>OpenAI</li></ul>
          </div>

          <div className="inds">
            <div className="inds__head">
              <h3>Industri yang kami layani</h3>
              <p>Pemahaman domain membuat sistem lebih cepat diterima pengguna dan sesuai regulasi.</p>
            </div>
            <ul>
              <li><b>Pemerintahan &amp; Lembaga</b><span>Kebencanaan, persuratan, data geospasial, layanan publik</span></li>
              <li><b>Perbankan &amp; Pembiayaan</b><span>Fidusia, integrasi bank–multifinance, back-office</span></li>
              <li><b>Kesehatan</b><span>Sistem klinik, rekam medis, farmasi, portal edukasi</span></li>
              <li><b>Telekomunikasi</b><span>Aplikasi pelanggan, dompet digital, layanan ISP</span></li>
              <li><b>Korporasi &amp; SDM</b><span>HRIS, payroll, absensi GPS, KPI, e-procurement</span></li>
              <li><b>UMKM &amp; Komunitas</b><span>Portal UMKM, platform relawan, bot WhatsApp</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* ============ PORTFOLIO (60%) ============ */}
      <section className="section section--tint" id="portofolio">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <div>
              <p className="kicker">Portofolio</p>
              <h2>Proyek pilihan 2024–2026.</h2>
            </div>
            <p>Sistem yang kami bangun dan kini digunakan oleh lembaga pemerintah, organisasi keagamaan, perusahaan, dan masyarakat.</p>
          </div>

          <article className="case">
            <div className="case__media"><img src="/assets/img/proj-2.webp" alt="Peta interaktif sistem Rambu Bencana BNPB" loading="lazy" width={1200} height={559} /></div>
            <div className="case__body">
              <p className="case__tag">Pemerintahan · Kebencanaan</p>
              <h3>Rambu Bencana — BNPB</h3>
              <p>Sistem manajemen rambu bencana nasional. Lokasi rambu di seluruh Indonesia ditampilkan pada peta interaktif dengan filter wilayah untuk pemantauan dan pengelolaan oleh otoritas pusat dan daerah.</p>
              <dl className="facts">
                <div><dt>Klien</dt><dd>BNPB Republik Indonesia</dd></div>
                <div><dt>Periode</dt><dd>2024 – 2025</dd></div>
                <div><dt>Lingkup</dt><dd>Web, peta interaktif, filter wilayah</dd></div>
              </dl>
            </div>
          </article>

          <article className="case case--rev">
            <div className="case__media"><img src="/assets/img/proj-7.webp" alt="Dasbor sistem persuratan Amanah DSN-MUI" loading="lazy" width={1200} height={559} /></div>
            <div className="case__body">
              <p className="case__tag">Lembaga Keagamaan · Persuratan Digital</p>
              <h3>Amanah — DSN-MUI</h3>
              <p>Sistem persuratan digital Dewan Syariah Nasional MUI: surat masuk/keluar, disposisi, arsip, agenda, dan notula rapat, dilengkapi database 166 fatwa (2000–2026) serta tanda tangan elektronik berbasis HSM dan Root CA.</p>
              <dl className="facts">
                <div><dt>Klien</dt><dd>DSN-MUI</dd></div>
                <div><dt>Periode</dt><dd>2026</dd></div>
                <div><dt>Teknologi</dt><dd>Next.js, React, shadcn/ui, Tailwind, Zustand</dd></div>
              </dl>
            </div>
          </article>

          <article className="case">
            <div className="case__media"><img src="/assets/img/proj-5.webp" alt="Modul absensi NaraPeople HCIS" loading="lazy" width={1200} height={559} /></div>
            <div className="case__body">
              <p className="case__tag">Korporasi · Human Capital</p>
              <h3>NaraPeople — HRIS / HCIS</h3>
              <p>Sistem SDM terpadu: data karyawan, rekrutmen, absensi berbasis GPS, lembur, cuti &amp; izin, payroll, dan KPI dalam satu dasbor, terintegrasi dengan aplikasi mobile karyawan.</p>
              <dl className="facts">
                <div><dt>Klien</dt><dd>PT Limanara Solusi Digital</dd></div>
                <div><dt>Periode</dt><dd>2025 – 2026</dd></div>
                <div><dt>Peran</dt><dd>Scrum Master &amp; Full-Stack Development</dd></div>
              </dl>
            </div>
          </article>

          <article className="case case--rev">
            <div className="case__media"><img src="/assets/img/proj-6.webp" alt="Dasbor Tim Kerja 2029" loading="lazy" width={1200} height={559} /></div>
            <div className="case__body">
              <p className="case__tag">Publik · AI &amp; WhatsApp</p>
              <h3>Tim Kerja 2029</h3>
              <p>Platform manajemen relawan dan pendukung. Pendaftaran melalui bot WhatsApp; dasbor memantau pertumbuhan relawan, sebaran geografis, dan verifikasi, dengan bantuan AI untuk membaca data melalui percakapan.</p>
              <dl className="facts">
                <div><dt>Sektor</dt><dd>Relawan pemilu</dd></div>
                <div><dt>Periode</dt><dd>2026</dd></div>
                <div><dt>Lingkup</dt><dd>Bot WhatsApp, peta sebaran, RBAC, AI</dd></div>
              </dl>
            </div>
          </article>

          <div className="works">
            <article className="work">
              <div className="work__media"><img src="/assets/img/proj-8.webp" alt="Aplikasi NaraPeople Mobile" loading="lazy" width={1200} height={559} /></div>
              <p className="case__tag">Mobile · 2025–2026</p>
              <h3>NaraPeople Mobile</h3>
              <p>Aplikasi karyawan Android: check-in/out, aktivitas harian, cuti/izin, leaderboard poin, KPI, dan reels internal.</p>
            </article>
            <article className="work">
              <div className="work__media"><img src="/assets/img/proj-3.webp" alt="Portal Jajanara" loading="lazy" width={1200} height={559} /></div>
              <p className="case__tag">Produk MSCODE · 2026</p>
              <h3>Jajanara</h3>
              <p>Portal UMKM kuliner dengan pencarian bahasa alami berbasis lokasi — “buka sekarang”, “dekat sini”.</p>
            </article>
            <article className="work">
              <div className="work__media"><img src="/assets/img/proj-4.webp" alt="Portal Kita Sehat" loading="lazy" width={1200} height={559} /></div>
              <p className="case__tag">Portal Edukasi · 2026</p>
              <h3>Kita Sehat</h3>
              <p>Portal informasi kesehatan keluarga dengan artikel berkategori, slider unggulan, dan ruang iklan.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ============ EXPERIENCE ============ */}
      <section className="section" id="pengalaman">
        <div className="wrap">
          <div className="sec-head sec-head--split">
            <div>
              <p className="kicker">Pengalaman</p>
              <h2>Rekam jejak di sektor strategis.</h2>
            </div>
            <p>Selain portofolio di atas, tim kami berpengalaman membangun sistem untuk perbankan, kesehatan, telekomunikasi, dan layanan publik.</p>
          </div>
          <div className="exp">
            <article><span className="exp__sec">Perbankan &amp; Pembiayaan</span><h3>Fidusiaku</h3><p>Platform pendaftaran sertifikat fidusia massal untuk pembiayaan kendaraan.</p><span className="exp__cl">Bank Mega · BNI · IndoMobil Finance</span></article>
            <article><span className="exp__sec">Kesehatan</span><h3>Nara+</h3><p>Sistem informasi klinik terpadu: pendaftaran, layanan medis, farmasi, billing, rekam medis.</p><span className="exp__cl">Klinik &amp; fasilitas kesehatan</span></article>
            <article><span className="exp__sec">Transportasi · BUMN</span><h3>E-Procurement &amp; HRIS</h3><p>Modul e-procurement dan HRIS dengan integrasi sistem dan kesiapan cloud.</p><span className="exp__cl">PELNI</span></article>
            <article><span className="exp__sec">Telekomunikasi · ISP</span><h3>HADIR &amp; MyArana</h3><p>Absensi dan monitoring karyawan, serta aplikasi pelanggan layanan internet.</p><span className="exp__cl">PT Arana Teknologi Indonesia</span></article>
            <article><span className="exp__sec">Publik</span><h3>MyTimses / Kamirido</h3><p>Manajemen relawan kampanye Jakarta 2024 dengan ribuan pengguna aktif.</p><span className="exp__cl">Pilkada &amp; Pileg Jakarta 2024</span></article>
            <article><span className="exp__sec">Telekomunikasi</span><h3>MyIM3, Dompetku, IMKas</h3><p>Produk digital konsumen berskala nasional dan platform e-learning korporat.</p><span className="exp__cl">Indosat Ooredoo Hutchison</span></article>
          </div>
        </div>
      </section>

      {/* ============ FOUNDER ============ */}
      <section className="section section--tint founder" id="founder">
        <div className="wrap">
          <div className="founder__grid">
            <div className="founder__side">
              <figure className="founder__photo">
                <img src="/assets/img/ceo.webp" alt="Miftah Steven, Founder &amp; CEO MSCODE" loading="lazy" width={720} height={1280} />
              </figure>
              <div className="founder__card">
                <strong>Miftah Steven</strong>
                <span>Founder &amp; Chief Executive Officer</span>
                <ul>
                  <li>Certified Scrum Master — ScrumAlliance</li>
                  <li>S.Kom. Teknik Informatika, UPN Veteran Jakarta</li>
                </ul>
              </div>
            </div>

            <div className="founder__main">
              <p className="kicker">Tentang Founder MSCODE</p>
              <h2>Miftah Steven</h2>
              <p className="founder__lead">Lebih dari dua dekade membangun perangkat lunak — dari sistem informasi kementerian, produk digital operator telekomunikasi nasional, hingga platform institusi dan AI.</p>
              <p>Miftah Steven memulai karier sebagai pengembang web pada 2009. Selama delapan tahun di Indosat Ooredoo Hutchison, ia berkembang dari full-stack developer menjadi AVP Solution Architect dan Digital Learning Solution Manager, berkontribusi pada MyIM3, Dompetku, IMKas, Portal Sales, dan situs Indosat, serta memimpin tim lintas fungsi bersama unit arsitektur, keamanan, dan bisnis.</p>
              <p>Ia merancang platform e-learning korporat Indosat yang diadopsi hampir seluruh karyawan dan menjadi aplikasi e-learning internal paling sukses dalam sejarah perusahaan. Melalui MSCODE, ia kini memimpin pengembangan sistem untuk institusi seperti BNPB dan DSN-MUI, sambil tetap terlibat langsung dalam arsitektur dan pengembangan.</p>

              <h3 className="career__title">Perjalanan karier</h3>
              <ol className="career">
                <li><time>Kini</time><div><b>Founder &amp; CEO, PT Mscode Inovasi Digital</b><span>Software engineering, system integration, AI integration</span></div></li>
                <li><time>2022 – kini</time><div><b>Senior Full-Stack Developer — Arana, Limanara, SDE</b><span>HADIR, MyArana, NaraPeople, Nara+, Fidusiaku, e-procurement PELNI</span></div></li>
                <li><time>2014 – 2022</time><div><b>AVP Solution Architect — Indosat Ooredoo Hutchison</b><span>MyIM3, Dompetku, IMKas, Portal Sales, e-learning korporat</span></div></li>
                <li><time>2009 – 2014</time><div><b>Senior Web Developer — berbagai perusahaan</b><span>SMSBunda (Kemenkes), manajemen pensiun Pertamina, Nonton.com</span></div></li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section className="contact" id="kontak">
        <div className="wrap contact__grid">
          <div>
            <p className="kicker kicker--light">Hubungi Kami</p>
            <h2>Mari diskusikan kebutuhan sistem Anda.</h2>
            <p>Sampaikan gambaran proyek Anda. Tim kami akan menghubungi untuk sesi konsultasi awal.</p>
            <ul className="contact__list">
              <li><span>Email</span><a href="mailto:miftahsteven@gmail.com">miftahsteven@gmail.com</a></li>
              <li><span>Telepon / WhatsApp</span><a href="https://wa.me/628558833244">+62 855-8833-244</a></li>
              <li><span>Kantor</span>Cibinong, Kabupaten Bogor, Jawa Barat</li>
            </ul>
          </div>
          <form className="form" id="contact-form">
            <div className="form__row">
              <label>Nama<input name="nama" required autoComplete="name" /></label>
              <label>Instansi / Perusahaan<input name="org" autoComplete="organization" /></label>
            </div>
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
            <label>Kebutuhan proyek<textarea name="pesan" rows={4} required></textarea></label>
            <button className="btn btn--primary" type="submit">Kirim Pesan</button>
            <small>Formulir akan membuka aplikasi email Anda dengan pesan yang sudah terisi.</small>
          </form>
        </div>
      </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer__top">
            <div className="footer__brand">
              <img src="/assets/img/logo-white.webp" alt="MSCODE" loading="lazy" width={380} height={120} />
              <p>PT Mscode Inovasi Digital — software engineering, system integration, dan AI integration.</p>
            </div>
            <div><h4>Perusahaan</h4><a href="#layanan">Layanan</a><a href="#portofolio">Portofolio</a><a href="#pengalaman">Pengalaman</a><a href="#founder">Founder</a></div>
            <div><h4>Layanan</h4><span>Software Engineering</span><span>System Integration</span><span>AI Integration</span><span>Digital Transformation</span></div>
            <div><h4>Kontak</h4><a href="mailto:miftahsteven@gmail.com">miftahsteven@gmail.com</a><a href="https://wa.me/628558833244">+62 855-8833-244</a><span>Cibinong, Kab. Bogor</span></div>
          </div>
          <div className="footer__bot"><span>© <span>{year}</span> PT Mscode Inovasi Digital. Seluruh hak dilindungi.</span><a href="#top">Kembali ke atas ↑</a></div>
        </div>
      </footer>
      <SiteEffects />
    </>
  );
}
