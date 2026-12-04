"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState, type KeyboardEvent } from "react";

type LeaderId = "ceo" | "coo";

const leaders: { id: LeaderId; name: string; role: string; short: string; initials: string; photo?: string; w?: number; h?: number }[] = [
  { id: "ceo", name: "Miftah Steven", role: "Founder & Chief Executive Officer", short: "Founder & CEO", initials: "MS", photo: "/assets/img/ceo.webp", w: 720, h: 1280 },
  { id: "coo", name: "Yoga Rifai Hamzah", role: "Co-Founder & Chief Operating Officer", short: "Co-Founder & COO", initials: "YR", photo: "/assets/img/coo.webp", w: 720, h: 828 },
];

const cooProducts = [
  { name: "myTimses", desc: "Aplikasi pemenangan pemilu" },
  { name: "Recommedia", desc: "Platform media monitoring cerdas" },
  { name: "mizana.id", desc: "Manajemen sekolah & pesantren terintegrasi" },
  { name: "AI-Sisten", desc: "Aplikasi asisten berbasis AI" },
  { name: "Manajemen Surat & Dokumen", desc: "Persuratan dan arsip digital" },
  { name: "ERP & HRIS", desc: "Solusi enterprise berskala besar" },
];

const cooClients = ["Pertamina", "Astra", "Brantas Abipraya", "Kemendagri", "Kementerian Agama", "Kementerian PANRB", "UNDP"];

function Avatar({ leader, size }: { leader: (typeof leaders)[number]; size: "sm" | "lg" }) {
  if (leader.photo) {
    return size === "sm" ? (
      <img className="ldr-tab__img" src={leader.photo} alt="" width={leader.w} height={leader.h} />
    ) : (
      <img src={leader.photo} alt={`${leader.name}, ${leader.short} MSCODE`} loading="lazy" width={leader.w} height={leader.h} />
    );
  }
  return (
    <span className={size === "sm" ? "ldr-tab__img ldr-mono" : "ldr-mono ldr-mono--lg"} aria-hidden={size === "sm"} role={size === "lg" ? "img" : undefined} aria-label={size === "lg" ? `${leader.name}, ${leader.short} MSCODE` : undefined}>
      {leader.initials}
    </span>
  );
}

export default function Leadership() {
  const [active, setActive] = useState<LeaderId>("ceo");
  const tabRefs = useRef<Record<LeaderId, HTMLButtonElement | null>>({ ceo: null, coo: null });

  // Deep links: mscode.id/#coo or #ceo open the matching profile.
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#", "");
      if (h === "coo" || h === "ceo") {
        setActive(h);
        document.getElementById("founder")?.scrollIntoView();
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const next: LeaderId = e.key === "Home" ? "ceo" : e.key === "End" ? "coo" : active === "ceo" ? "coo" : "ceo";
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  const ceo = leaders[0];
  const coo = leaders[1];

  return (
    <section className="section section--tint founder" id="founder" aria-labelledby="ldr-title">
      <div className="wrap">
        <div className="sec-head sec-head--split">
          <div>
            <p className="kicker">Kepemimpinan MSCODE</p>
            <h2 id="ldr-title">Dipimpin oleh praktisi dengan pengalaman lebih dari dua dekade.</h2>
          </div>
          <p>Pilih profil untuk mengenal lebih dekat jajaran pimpinan yang memastikan setiap proyek MSCODE berjalan tepat secara teknis maupun operasional.</p>
        </div>

        <div className="ldr-tabs" role="tablist" aria-label="Profil pimpinan MSCODE">
          {leaders.map((l) => (
            <button
              key={l.id}
              ref={(el) => {
                tabRefs.current[l.id] = el;
              }}
              id={`ldr-tab-${l.id}`}
              role="tab"
              type="button"
              aria-selected={active === l.id}
              aria-controls={`ldr-panel-${l.id}`}
              tabIndex={active === l.id ? 0 : -1}
              className="ldr-tab"
              onClick={() => setActive(l.id)}
              onKeyDown={onKey}
            >
              <Avatar leader={l} size="sm" />
              <span className="ldr-tab__txt">
                <b>{l.name}</b>
                <span>{l.short}</span>
              </span>
              <span className="ldr-tab__cta" aria-hidden="true">{active === l.id ? "Sedang dilihat" : "Lihat profil →"}</span>
            </button>
          ))}
        </div>

        {/* ---------- CEO ---------- */}
        <div className="founder__grid ldr-panel" role="tabpanel" id="ldr-panel-ceo" aria-labelledby="ldr-tab-ceo" hidden={active !== "ceo"}>
          <div className="founder__side">
            <figure className="founder__photo">
              <Avatar leader={ceo} size="lg" />
            </figure>
            <div className="founder__card">
              <strong>{ceo.name}</strong>
              <span>{ceo.role}</span>
              <ul>
                <li>Certified Scrum Master — ScrumAlliance</li>
                <li>S.Kom. Teknik Informatika, UPN Veteran Jakarta</li>
              </ul>
            </div>
          </div>

          <div className="founder__main">
            <p className="kicker">Founder &amp; CEO</p>
            <h3 className="ldr-name">{ceo.name}</h3>
            <p className="founder__lead">Lebih dari dua dekade membangun perangkat lunak — dari sistem informasi kementerian, produk digital operator telekomunikasi nasional, hingga platform institusi dan AI.</p>
            <p>Miftah Steven memulai karier sebagai pengembang web pada 2009. Selama delapan tahun di Indosat Ooredoo Hutchison, ia berkembang dari full-stack developer menjadi AVP Solution Architect dan Digital Learning Solution Manager, berkontribusi pada MyIM3, Dompetku, IMKas, Portal Sales, dan situs Indosat, serta memimpin tim lintas fungsi bersama unit arsitektur, keamanan, dan bisnis.</p>
            <p>Ia merancang platform e-learning korporat Indosat yang diadopsi hampir seluruh karyawan dan menjadi aplikasi e-learning internal paling sukses dalam sejarah perusahaan. Melalui MSCODE, ia kini memimpin pengembangan sistem untuk institusi seperti BNPB dan DSN-MUI, sambil tetap terlibat langsung dalam arsitektur dan pengembangan.</p>

            <h4 className="career__title">Perjalanan karier</h4>
            <ol className="career">
              <li><time>Kini</time><div><b>Founder &amp; CEO, PT Mscode Inovasi Digital</b><span>Software engineering, system integration, AI integration</span></div></li>
              <li><time>2022 – kini</time><div><b>Senior Full-Stack Developer — Arana, Limanara, SDE</b><span>HADIR, MyArana, NaraPeople, Nara+, Fidusiaku, e-procurement PELNI</span></div></li>
              <li><time>2014 – 2022</time><div><b>AVP Solution Architect — Indosat Ooredoo Hutchison</b><span>MyIM3, Dompetku, IMKas, Portal Sales, e-learning korporat</span></div></li>
              <li><time>2009 – 2014</time><div><b>Senior Web Developer — berbagai perusahaan</b><span>SMSBunda (Kemenkes), manajemen pensiun Pertamina, Nonton.com</span></div></li>
            </ol>
          </div>
        </div>

        {/* ---------- COO ---------- */}
        <div className="founder__grid ldr-panel" role="tabpanel" id="ldr-panel-coo" aria-labelledby="ldr-tab-coo" hidden={active !== "coo"}>
          <div className="founder__side">
            <figure className="founder__photo">
              <Avatar leader={coo} size="lg" />
            </figure>
            <div className="founder__card">
              <strong>{coo.name}</strong>
              <span>{coo.role}</span>
              <ul>
                <li>Magister Corporate Communication</li>
                <li>Aktif di asosiasi IT nasional</li>
                <li>Penulis &amp; pegiat literasi digital</li>
              </ul>
            </div>
          </div>

          <div className="founder__main">
            <p className="kicker">Co-Founder &amp; COO</p>
            <h3 className="ldr-name">{coo.name}</h3>
            <p className="founder__lead">Digital strategist dan praktisi teknologi informasi dengan pengalaman lebih dari 20 tahun mengawal transformasi digital lintas sektor.</p>
            <p>Sebagai pendiri dan pemimpin di berbagai perusahaan konsultan ICT dan pengembang perangkat lunak, Yoga Rifai Hamzah sukses melahirkan beragam inovasi produk digital yang berdampak luas. Kepiawaiannya dalam menyelaraskan teknologi dengan strategi komunikasi telah dipercaya oleh berbagai korporasi nasional, kementerian, dan lembaga internasional.</p>
            <p>Di luar kiprah profesionalnya, lulusan Magister Corporate Communication ini aktif dalam asosiasi IT nasional serta dikenal sebagai penulis dan pegiat literasi digital masyarakat. Di MSCODE, ia memimpin operasional dan memastikan setiap solusi selaras dengan strategi bisnis klien.</p>

            <h4 className="career__title">Produk digital yang dikembangkan</h4>
            <ul className="ldr-products">
              {cooProducts.map((p) => (
                <li key={p.name}><b>{p.name}</b><span>{p.desc}</span></li>
              ))}
            </ul>

            <h4 className="career__title">Dipercaya oleh</h4>
            <ul className="ldr-clients">
              {cooClients.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
