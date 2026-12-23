import type { ExperienceRole } from "@/types/portfolio"

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: "niramas",
    role: {
      en: "Full Stack Web Developer",
      id: "Full Stack Web Developer",
    },
    company: "PT Niramas Utama",
    isCurrent: true,
    employmentType: { en: "Contract", id: "Kontrak" },
    period: { en: "May 2026 – Present", id: "Mei 2026 – Sekarang" },
    location: {
      en: "Bekasi, Jawa Barat, Indonesia · On-site",
      id: "Bekasi, Jawa Barat, Indonesia · On-site",
    },
    highlights: {
      en: [
        "Engineered background schedulers, automated IMAP email retrieval, issue escalation, multi-level approval workflows, and SAP material naming automation.",
        "Built real-time KPI dashboards, Leaflet.js GPS tracking & trip anomaly maps in collaboration with Data Engineers, and comprehensive audit trails.",
        "Delivered multi-entity SOP directories with watermarked signed-URL PDF previews, DVAC internal audit middleware, audit-ready Excel workflows, cross-domain portal refactoring, RBAC middleware, and 3-step email OTP recovery.",
      ],
      id: [
        "Membangun background scheduler, penarikan email IMAP otomatis, alur eskalasi isu & approval bertingkat, sampai tool standardisasi penamaan material SAP.",
        "Membuat dashboard KPI real-time, peta tracking GPS & deteksi anomali driver pakai Leaflet.js bareng tim Data Engineer, lengkap dengan audit trail.",
        "Mengembangkan direktori SOP multi-entitas dengan preview PDF ber-watermark, middleware audit DVAC, import/export Excel siap audit, refaktor navigasi lintas domain portal korporat & investor, middleware RBAC, serta reset password OTP 3 tahap.",
      ],
    },
    skills: [
      "PHP 8.2–8.3",
      "Laravel 12–13",
      "MySQL",
      "JavaScript",
      "Tailwind CSS 4",
      "Leaflet.js",
      "OpenSpout",
      "ERP / SAP",
      "CI/CD",
      "Postman API",
      "GitHub",
    ],
    internalLink: {
      path: "/enterprise",
      label: {
        en: "Inspect 5 Enterprise Projects (E1–E5)",
        id: "Lihat 5 Proyek Enterprise (E1–E5)",
      },
    },
  },
  {
    id: "integrasindo",
    role: {
      en: "Full Stack Developer & External Auditor",
      id: "Full Stack Developer & Auditor Eksternal",
    },
    company: "PT. Integrasindo Multi Kreasi",
    isCurrent: false,
    employmentType: { en: "Part-time", id: "Paruh Waktu" },
    period: {
      en: "Feb 2025 – May 2026 · 1 yr 4 mos",
      id: "Feb 2025 – Mei 2026 · 1 thn 4 bln",
    },
    location: {
      en: "Cianjur, Jawa Barat, Indonesia · Hybrid",
      id: "Cianjur, Jawa Barat, Indonesia · Hybrid",
    },
    highlights: {
      en: [
        "Engineered a real-time POS → Accounting sync engine with DB-level pessimistic locking, Weighted Average Cost (WAC) inventory valuation, and a proprietary software licensing ecosystem (OTP 2FA generator + embedded verifier middleware).",
        "Orchestrated 4 product modules (Basic, Full, Retail, Manufacturing), built a custom 6-layer PHP obfuscation engine, packaged Laravel apps into offline Windows installers (PHPExeDesktop + InnoSetup), and managed production, demo, and QA staging deployments.",
        "Conducted on-site external audits to verify client accounting system implementations against SOP and applicable financial regulations.",
      ],
      id: [
        "Membangun sync engine POS → Akuntansi secara real-time dengan DB locking, valuasi stok Weighted Average Cost (WAC), serta sistem lisensi software (generator OTP 2FA + middleware validasi di tiap aplikasi).",
        "Mengelola 4 modul produk (Basic, Full, Retail, Manufacturing), membuat engine obfuscation PHP 6 lapis, mengemas aplikasi Laravel jadi installer Windows offline (PHPExeDesktop + InnoSetup), sekaligus menangani deployment produksi, demo, dan QA staging.",
        "Melakukan audit eksternal langsung di lokasi klien untuk memastikan implementasi sistem akuntansi sesuai SOP dan standar keuangan yang berlaku.",
      ],
    },
    skills: [
      "PHP / Laravel",
      "MySQL",
      "SQLite",
      "Accounting & Double-Entry",
      "PHPExeDesktop",
      "InnoSetup",
      "CI/CD",
      "External Audit",
    ],
    internalLink: {
      path: "/commercial",
      label: {
        en: "Open Live Demos & 5 Case Studies",
        id: "Buka Demo Langsung & 5 Studi Kasus",
      },
    },
    externalLink: {
      href: "https://inniakundigi.co.id",
      label: "inniakundigi.co.id",
    },
  },
  {
    id: "jasamarga",
    role: {
      en: "Full Stack Developer",
      id: "Full Stack Developer",
    },
    company: "PT Jasamarga Related Business",
    isCurrent: false,
    employmentType: { en: "Internship", id: "Magang" },
    period: {
      en: "Jul 2022 – Sep 2022 · 3 mos",
      id: "Jul 2022 – Sep 2022 · 3 bln",
    },
    location: {
      en: "Cimahi, Jawa Barat, Indonesia",
      id: "Cimahi, Jawa Barat, Indonesia",
    },
    highlights: {
      en: [
        "Analyzed system requirements and translated them into UML diagrams (use case, activity) and ERD database models.",
        "Designed UI/UX mockups using Figma for an internal digital advertisement booking platform covering negotiation, survey scheduling, and online payments.",
        "Developed core web features using PHP/Laravel during the construction phase and managed version control via GitHub.",
      ],
      id: [
        "Menganalisis kebutuhan sistem lalu menyusunnya ke dalam diagram UML (use case, activity) dan desain database ERD.",
        "Membuat mockup UI/UX di Figma untuk platform internal pemesanan slot iklan digital mencakup negosiasi harga, jadwal survei, dan pembayaran online.",
        "Mengembangkan fitur inti web pakai PHP/Laravel pada tahap implementasi dan mengelola versioning lewat GitHub.",
      ],
    },
    skills: [
      "PHP / Laravel",
      "Bootstrap",
      "HTML / CSS",
      "UML Diagrams",
      "ERD",
      "Figma",
      "GitHub",
      "System Documentation",
    ],
    internalLink: {
      path: "/commercial/website-iklan-jmrb",
      label: {
        en: "Inspect 2026 Laravel 13 Upgrade",
        id: "Lihat Upgrade Laravel 13 (2026)",
      },
    },
    externalLink: {
      href: "https://website-iklan-jmrb.vercel.app/",
      label: "website-iklan-jmrb.vercel.app",
    },
  },
]
