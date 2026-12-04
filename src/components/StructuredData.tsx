import { site } from "@/lib/site";

const projects = [
  { name: "Rambu Bencana", client: "BNPB Republik Indonesia", desc: "Sistem manajemen rambu bencana nasional berbasis peta interaktif.", image: "proj-2" },
  { name: "Amanah", client: "DSN-MUI", desc: "Persuratan dan tanda tangan digital berbasis HSM dan Root CA.", image: "proj-7" },
  { name: "NaraPeople HRIS / HCIS", client: "PT Limanara Solusi Digital", desc: "Sistem SDM terpadu: absensi GPS, payroll, KPI, cuti dan izin.", image: "proj-5" },
  { name: "Tim Kerja 2029", client: "Relawan pemilu", desc: "Manajemen relawan via bot WhatsApp dengan analitik berbantuan AI.", image: "proj-6" },
  { name: "NaraPeople Mobile", client: "PT Limanara Solusi Digital", desc: "Aplikasi karyawan Android terintegrasi HRIS.", image: "proj-8" },
  { name: "Jajanara", client: "Produk MSCODE", desc: "Portal UMKM kuliner dengan pencarian bahasa alami.", image: "proj-3" },
  { name: "Kita Sehat", client: "Portal edukasi", desc: "Portal informasi kesehatan keluarga.", image: "proj-4" },
];

const services = ["Software Engineering", "System Integration", "AI Integration", "Digital Transformation"];

/** schema.org JSON-LD for the home page: organization, founder, website, services and portfolio. */
export default function StructuredData() {
  const orgId = `${site.url}/#organization`;
  const founderId = `${site.url}/#founder`;
  const cooId = `${site.url}/#coo`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.name,
        legalName: site.legalName,
        alternateName: "Mscode Inovasi Digital",
        url: site.url,
        logo: { "@type": "ImageObject", url: `${site.url}/assets/img/logo.png`, width: 569, height: 180 },
        image: `${site.url}/opengraph-image`,
        description: site.description,
        email: site.email,
        telephone: site.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: site.locality,
          addressRegion: site.region,
          addressCountry: site.country,
        },
        areaServed: { "@type": "Country", name: "Indonesia" },
        founder: [{ "@id": founderId }, { "@id": cooId }],
        employee: [{ "@id": founderId }, { "@id": cooId }],
        knowsAbout: [
          "Software Engineering",
          "System Integration",
          "Artificial Intelligence",
          "Mobile Application Development",
          "Web Application Development",
          "Human Resource Information Systems",
          "Digital Transformation",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: site.email,
          telephone: site.phone,
          areaServed: "ID",
          availableLanguage: ["id", "en"],
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Layanan MSCODE",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s, provider: { "@id": orgId } },
          })),
        },
      },
      {
        "@type": "Person",
        "@id": founderId,
        name: site.founder.name,
        jobTitle: site.founder.jobTitle,
        image: `${site.url}${site.founder.image}`,
        worksFor: { "@id": orgId },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Universitas Pembangunan Nasional Veteran Jakarta" },
        hasCredential: { "@type": "EducationalOccupationalCredential", name: "Certified Scrum Master (ScrumAlliance)" },
        url: `${site.url}/#founder`,
      },
      {
        "@type": "Person",
        "@id": cooId,
        name: "Yoga Rifai Hamzah",
        image: `${site.url}/assets/img/coo.webp`,
        jobTitle: "Co-Founder & Chief Operating Officer",
        description:
          "Digital strategist dan praktisi teknologi informasi dengan pengalaman lebih dari 20 tahun mengawal transformasi digital lintas sektor.",
        worksFor: { "@id": orgId },
        hasCredential: { "@type": "EducationalOccupationalCredential", name: "Magister Corporate Communication" },
        knowsAbout: ["Digital Strategy", "Corporate Communication", "Digital Transformation", "ERP", "HRIS", "Media Monitoring"],
        url: `${site.url}/#coo`,
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: "id-ID",
        publisher: { "@id": orgId },
      },
      {
        "@type": "WebPage",
        "@id": `${site.url}/#webpage`,
        url: site.url,
        name: site.title,
        description: site.description,
        inLanguage: "id-ID",
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": orgId },
        primaryImageOfPage: `${site.url}/opengraph-image`,
      },
      {
        "@type": "ItemList",
        "@id": `${site.url}/#portofolio`,
        name: "Portofolio MSCODE 2024–2026",
        itemListElement: projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "CreativeWork",
            name: p.name,
            description: p.desc,
            image: `${site.url}/assets/img/${p.image}.webp`,
            creator: { "@id": orgId },
            sourceOrganization: { "@type": "Organization", name: p.client },
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here; escape "<" to prevent </script> breakouts.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
