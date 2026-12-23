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
        "Built scheduled background jobs, automatic IMAP email ticket fetching, multi-step approval flows, and a 40-character SAP material naming tool.",
        "Worked with Data Engineers to build real-time KPI dashboards and interactive Leaflet maps for tracking GPS delivery anomalies.",
        "Created an internal SOP & Audit portal across 3 subsidiaries with watermarked PDF previews, automatic audit access re-approval (DVAC), RBAC, and email OTP login recovery.",
      ],
      id: [
        "Membuat job otomatis di background, penarik email tiket IMAP, alur persetujuan bertingkat, dan alat standardisasi penamaan material SAP (batas 40 karakter).",
        "Bekerja bareng tim Data Engineer membangun dashboard KPI real-time dan peta Leaflet interaktif untuk memantau anomali pengiriman GPS.",
        "Membangun portal SOP & Audit untuk 3 anak perusahaan dengan preview PDF ber-watermark, kontrol akses audit otomatis (DVAC), RBAC, dan reset password lewat email OTP.",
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
        "Built an automatic POS-to-Accounting sync engine (with database row locking), Weighted Average Cost (WAC) stock calculation, and a per-device software licensing system.",
        "Maintained 4 product editions from one codebase, built a 6-layer PHP code obfuscator, and packaged Laravel web apps into offline Windows installers (.exe).",
        "Visited client offices as an external auditor to check that their accounting software setup matched SOPs and financial reporting rules.",
      ],
      id: [
        "Membuat mesin sinkronisasi otomatis dari Kasir (POS) ke jurnal Akuntansi dengan row locking, perhitungan stok rata-rata (WAC), dan sistem lisensi per perangkat.",
        "Merawat 4 paket produk dari satu codebase, membuat obfuscator PHP 6 lapis, dan mengemas aplikasi web Laravel jadi installer Windows offline (.exe).",
        "Turun langsung ke lokasi klien sebagai auditor eksternal untuk memastikan penggunaan sistem akuntansi sesuai SOP dan aturan laporan keuangan.",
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
