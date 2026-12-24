import type { Locale, LocalizedText } from "@/types/portfolio"

export interface ResumeSkillRow {
  label: LocalizedText
  items: string
}

export interface ResumeExperienceGroup {
  heading?: LocalizedText
  bullets: Record<Locale, { lead?: string; text: string }[]>
}

export interface ResumeExperienceEntry {
  role: LocalizedText
  company: string
  period: LocalizedText
  groups: ResumeExperienceGroup[]
}

export interface ResumeCertification {
  title: LocalizedText
  issuer: string
  url?: string
}

export interface ResumeOrganization {
  role: LocalizedText
  org: string
  period: LocalizedText
}

export const RESUME_DATA = {
  fullName: "Subagja Eric Dallan",
  location: "Cianjur, Jawa Barat, Indonesia",
  phone: "+62877-2511-3689",
  email: "ericsubagja66@gmail.com",
  links: {
    linkedin: "https://www.linkedin.com/in/subagja-eric-dallan-5723811b9/",
    github: "https://github.com/ericdallan",
    portfolio: "https://ericdallan.github.io/",
  },
  headings: {
    summary: { en: "SUMMARY", id: "RINGKASAN" },
    skills: { en: "TECHNICAL SKILLS", id: "KEAHLIAN TEKNIS" },
    experience: { en: "WORK EXPERIENCE", id: "PENGALAMAN KERJA" },
    projects: { en: "SELECTED PROJECTS", id: "PROYEK PILIHAN" },
    education: { en: "EDUCATION", id: "PENDIDIKAN" },
    certifications: { en: "CERTIFICATIONS", id: "SERTIFIKASI" },
    organization: { en: "ORGANIZATION EXPERIENCE", id: "PENGALAMAN ORGANISASI" },
  },
  summary: {
    en: "Information Systems graduate from Telkom University (GPA 3.56/4.00) with proven experience as a Full Stack Web Developer. Skilled in architecting end-to-end enterprise web solutions, automating complex workflows, background email schedulers, and integrating SAP master data. Proficient in building real-time analytics dashboards, geospatial telemetry mapping, and multi-tenant document directories. Seeking a Full Stack Developer or Systems Analyst role.",
    id: "Lulusan Sistem Informasi Universitas Telkom (IPK 3.56/4.00) dengan pengalaman sebagai Full Stack Web Developer. Berpengalaman merancang aplikasi web enterprise end-to-end, otomasi workflow kompleks, scheduler email otomatis, dan standardisasi master data SAP. Mahir membangun dashboard analitik real-time, pemetaan telemetri geospasial, serta direktori dokumen multi-entitas. Terbuka untuk peran Full Stack Developer atau System Analyst.",
  } satisfies LocalizedText,
  skills: [
    {
      label: { en: "Languages", id: "Bahasa" },
      items: "JavaScript, PHP, TypeScript, HTML/CSS, SQL",
    },
    {
      label: { en: "Frameworks", id: "Framework" },
      items: "Laravel, Inertia.js, React, Tailwind CSS, Bootstrap",
    },
    {
      label: { en: "Tools", id: "Tools" },
      items:
        "Git/GitHub, Sourcetree, VS Code, Laragon, Postman, PHPExeDesktop, InnoSetup",
    },
    {
      label: { en: "Data & BI", id: "Data & BI" },
      items: "MySQL, SQLite, Pentaho, Tableau",
    },
    {
      label: { en: "Design", id: "Desain" },
      items: "Figma, Draw.io",
    },
    {
      label: { en: "Other", id: "Lainnya" },
      items:
        "UML Diagrams, Google Docs/Sheets, REST APIs, Leaflet.js, Chart.js, OpenSpout",
    },
  ] satisfies ResumeSkillRow[],
  experience: [
    {
      role: { en: "Full Stack Developer", id: "Full Stack Developer" },
      company: "PT. Niramas Utama Tbk, Indonesia",
      period: { en: "May 2026 – Present", id: "Mei 2026 – Sekarang" },
      groups: [
        {
          heading: {
            en: "System Architecture & Workflow Automation",
            id: "Arsitektur Sistem & Otomasi Workflow",
          },
          bullets: {
            en: [
              {
                text: "Engineered background schedulers and automated email retrieval to replace manual processes with configurable intervals.",
              },
              {
                text: "Implemented issue escalation and multi-level approval workflows with real-time notifications and customizable email templates.",
              },
              {
                text: "Developed automated data generators, including an SAP material naming suggestion tool using historical master data.",
              },
            ],
            id: [
              {
                text: "Membangun background scheduler dan penarikan email otomatis untuk menggantikan proses manual dengan interval yang dapat dikonfigurasi.",
              },
              {
                text: "Mengimplementasikan eskalasi isu dan workflow approval berjenjang dengan notifikasi real-time serta template email dinamis.",
              },
              {
                text: "Mengembangkan generator data otomatis, termasuk alat saran penamaan material SAP berbasis data historis master.",
              },
            ],
          },
        },
        {
          heading: {
            en: "Analytics & Data Visualization",
            id: "Analitik & Visualisasi Data",
          },
          bullets: {
            en: [
              {
                text: "Built real-time KPI dashboards for ticket status, channel distribution (Web, Email, Direct Message), and SAP material completion.",
              },
              {
                text: "Integrated Leaflet.js maps with Data Engineers for GPS tracking, driver anomaly visualization, and interactive trip analysis.",
              },
              {
                text: "Developed audit trails and activity logs for system executions, email history, and master data changes.",
              },
            ],
            id: [
              {
                text: "Membangun dashboard KPI real-time untuk status tiket, distribusi kanal (Web, Email, Direct Message), dan progres kelengkapan material SAP.",
              },
              {
                text: "Mengintegrasikan peta Leaflet.js bersama Data Engineer untuk pelacakan GPS, visualisasi anomali pengiriman, dan analisis perjalanan interaktif.",
              },
              {
                text: "Mengembangkan audit trail dan log aktivitas untuk eksekusi sistem, riwayat email, serta perubahan master data.",
              },
            ],
          },
        },
        {
          heading: {
            en: "Document & Content Management",
            id: "Manajemen Dokumen & Konten",
          },
          bullets: {
            en: [
              {
                text: "Built multi-tenant SOP directories with subsidiary and department categorization, version control, and document access workflows.",
              },
              {
                text: "Implemented bulk document matching and audit-ready Excel import/export processes.",
              },
            ],
            id: [
              {
                text: "Membangun direktori SOP multi-entitas dengan kategorisasi anak perusahaan & departemen, kontrol versi, dan alur izin akses dokumen.",
              },
              {
                text: "Mengimplementasikan bulk document matching serta proses import/export Excel siap audit.",
              },
            ],
          },
        },
        {
          heading: { en: "UI/UX & Integration", id: "UI/UX & Integrasi" },
          bullets: {
            en: [
              {
                text: "Redesigned customer portals, corporate landing pages, and authentication flows to improve usability.",
              },
              {
                text: "Refactored website architecture for seamless cross-domain navigation between corporate and investor portals.",
              },
            ],
            id: [
              {
                text: "Mendesain ulang portal pelanggan, landing page korporat, dan alur autentikasi untuk meningkatkan kemudahan penggunaan.",
              },
              {
                text: "Merefaktor arsitektur web untuk navigasi lintas domain yang mulus antara portal korporat dan portal investor.",
              },
            ],
          },
        },
        {
          heading: {
            en: "Security & Administration",
            id: "Keamanan & Administrasi",
          },
          bullets: {
            en: [
              {
                text: "Implemented Role-Based Access Control (RBAC) with custom route middleware.",
              },
              {
                text: "Built a secure 3-step email OTP recovery flow and administration panels for system settings and user management.",
              },
            ],
            id: [
              {
                text: "Mengimplementasikan Role-Based Access Control (RBAC) menggunakan custom route middleware.",
              },
              {
                text: "Membangun alur reset password OTP email 3 tahap serta panel administrasi pengaturan sistem dan manajemen pengguna.",
              },
            ],
          },
        },
      ],
    },
    {
      role: {
        en: "Full Stack Developer / External Auditor",
        id: "Full Stack Developer / Auditor Eksternal",
      },
      company: "PT. Integrasindo Multi Kreasi, Indonesia",
      period: { en: "Feb 2025 – May 2026", id: "Feb 2025 – Mei 2026" },
      groups: [
        {
          heading: {
            en: "Advanced System Integration & Inventory Engineering",
            id: "Integrasi Sistem & Rekayasa Inventori",
          },
          bullets: {
            en: [
              {
                lead: "Automated System Integration",
                text: "Designed and engineered a synchronization engine to automate the conversion of POS transaction data into Accounting records, including automated journal entries and robust handling of race conditions to ensure data integrity.",
              },
              {
                lead: "Dynamic Stock Management",
                text: "Built automated inventory management logic integrated across various transaction types (Sales, Purchases, and Returns) that adjusts stock balances in real-time.",
              },
              {
                lead: "Inventory Valuation",
                text: "Implemented inventory valuation using the Weighted Average Cost (WAC) method to maintain precise asset value accuracy for every incoming transaction.",
              },
              {
                lead: "Product Security & Licensing",
                text: "Developed a proprietary licensing ecosystem, including a license key generator and a middleware-based verification system to control software distribution and prevent unauthorized usage.",
              },
            ],
            id: [
              {
                lead: "Integrasi Sistem Otomatis",
                text: "Merancang dan membangun sync engine untuk mengonversi transaksi POS ke jurnal akuntansi secara otomatis dengan penanganan race condition demi integritas data.",
              },
              {
                lead: "Manajemen Stok Dinamis",
                text: "Membangun logika inventori otomatis lintas transaksi (Penjualan, Pembelian, dan Retur) yang memperbarui saldo stok secara real-time.",
              },
              {
                lead: "Valuasi Persediaan (WAC)",
                text: "Mengimplementasikan perhitungan nilai stok metode Weighted Average Cost (WAC) untuk menjaga akurasi nilai aset di setiap transaksi masuk.",
              },
              {
                lead: "Keamanan Produk & Lisensi",
                text: "Mengembangkan sistem lisensi proprietary meliputi generator license key dan middleware verifikasi untuk mengontrol distribusi software.",
              },
            ],
          },
        },
        {
          heading: {
            en: "Software Architecture & Deployment",
            id: "Arsitektur Software & Deployment",
          },
          bullets: {
            en: [
              {
                lead: "Product Scalability",
                text: "Orchestrated the development of four specialized modules (Basic, Full, Retail, and Manufacturing) for POS and Accounting applications, ensuring data consistency through Database Transactions.",
              },
              {
                lead: "Hybrid Desktop Solutions",
                text: "Integrated web-based applications into standalone desktop solutions for client local operational needs, managing packaging and creation of independent installers.",
              },
              {
                lead: "Background Data Synchronization",
                text: "Developed an automated data synchronization mechanism with performance throttling, enabling seamless data exchange between applications without compromising responsiveness.",
              },
              {
                lead: "Full-Cycle Environment Management",
                text: "Managed deployment and maintenance of the company's digital ecosystem, including corporate profile, POS & Accounting demo platforms for pre-sales, and a dedicated staging server for QA.",
              },
            ],
            id: [
              {
                lead: "Skalabilitas Produk",
                text: "Mengarahkan pengembangan empat varian modul (Basic, Full, Retail, dan Manufacturing) untuk aplikasi POS dan Akuntansi dengan konsistensi Database Transactions.",
              },
              {
                lead: "Solusi Desktop Hybrid",
                text: "Mengemas aplikasi web menjadi software desktop offline untuk operasional lokal klien, termasuk pembuatan installer mandiri.",
              },
              {
                lead: "Sinkronisasi Data Latar Belakang",
                text: "Mengembangkan mekanisme sinkronisasi data otomatis dengan performance throttling agar pertukaran data berjalan lancar tanpa mengganggu kecepatan aplikasi.",
              },
              {
                lead: "Manajemen Environment Menyeluruh",
                text: "Mengelola deployment website profil perusahaan, server demo POS & Akuntansi untuk pre-sales, serta server staging khusus QA.",
              },
            ],
          },
        },
        {
          heading: { en: "Audit & Compliance", id: "Audit & Kepatuhan" },
          bullets: {
            en: [
              {
                lead: "On-Site External Auditing",
                text: "Conducted regular field verifications to ensure client-side accounting system implementations complied with Standard Operating Procedures (SOP) and financial regulations.",
              },
            ],
            id: [
              {
                lead: "Audit Eksternal Lapangan",
                text: "Melakukan verifikasi lapangan berkala untuk memastikan implementasi sistem akuntansi di sisi klien mematuhi SOP dan regulasi keuangan.",
              },
            ],
          },
        },
      ],
    },
    {
      role: {
        en: "Full Stack Developer (Intern)",
        id: "Full Stack Developer (Magang)",
      },
      company: "PT. Jasamarga Related Business, Bandung",
      period: { en: "Jul 2022 – Sep 2022", id: "Jul 2022 – Sep 2022" },
      groups: [
        {
          bullets: {
            en: [
              {
                text: "Analyzed system requirements and translated them into UML Diagrams and ERD database models.",
              },
              {
                text: "Collaborated on UI/UX design using Figma and maintained version control via GitHub.",
              },
              {
                text: "Developed core web features using PHP/Laravel during the construction phase of the project.",
              },
            ],
            id: [
              {
                text: "Menganalisis kebutuhan sistem dan menerjemahkannya ke dalam diagram UML serta model database ERD.",
              },
              {
                text: "Berkolaborasi merancang UI/UX menggunakan Figma dan mengelola version control melalui GitHub.",
              },
              {
                text: "Mengembangkan fitur inti web menggunakan PHP/Laravel selama tahap konstruksi proyek.",
              },
            ],
          },
        },
      ],
    },
  ] as ResumeExperienceEntry[],
  featuredProjects: [
    {
      name: "SmartPOS Hybrid — Retail & PPOB Agency Cashier (Demo)",
      url: "https://kelontong-wandi.vercel.app/",
      urlLabel: "kelontong-wandi.vercel.app",
      stack: "Laravel 13, PHP 8.3, Tailwind CSS 4, Alpine.js, Yajra DataTables v13, MySQL/SQLite, Vercel PHP",
      summary: {
        en: "Hybrid POS and P&L app for grocery stores with PPOB/agency services (developed under PT. Integrasindo Multi Kreasi, hosted in Vercel demo mode): combines retail items and agency transactions in one invoice, separates retail profit from agency admin fees, tracks 3 expense types, and sends automatic owner email alerts on low stock, critical deposits, or large expenses.",
        id: "Aplikasi kasir dan laba rugi hybrid untuk toko kelontong dengan layanan PPOB/agen (dikembangkan di PT. Integrasindo Multi Kreasi, berjalan dalam mode demo Vercel): menggabungkan transaksi retail dan jasa agen dalam 1 struk, memisahkan laba retail dari komisi admin agen, mencatat 3 tipe pengeluaran, serta mengirim alert email otomatis ke Owner saat stok minim, deposit kritis, atau pengeluaran besar.",
      } satisfies LocalizedText,
    },
    {
      name: "Sistem Keuangan Keluarga — Family Finance & Approval Portal (Technical Interview Demo)",
      url: "https://sistem-keuangan-keluarga-alpha.vercel.app/",
      urlLabel: "sistem-keuangan-keluarga-alpha.vercel.app",
      stack: "Laravel 13, PHP 8.3, Livewire 3, Bootstrap 5, DataTables 2, Maatwebsite Excel (Pivot), DomPDF, PHPUnit 12",
      summary: {
        en: "Built as a Full Stack Developer technical interview project for PT Niramas Utama (hosted in Vercel demo mode with sample data): features RBAC policies, double-approval locking (DB::transaction + lockForUpdate), automatic income recording on approval, policy-guarded private receipt storage, multi-sheet Excel Pivot exports with live formulas, DomPDF modal previews, and 18 passing PHPUnit 12 tests.",
        id: "Dibuat sebagai proyek tes teknis Full Stack Developer untuk PT Niramas Utama (berjalan dalam mode demo di Vercel dengan data simulasi): mencakup RBAC policy, anti double-approval (DB::transaction + lockForUpdate), pencatatan pemasukan otomatis, penyimpanan struk privat ber-Policy, export Excel Pivot multi-sheet berumus aktif, preview modal DomPDF, dan 18 tes PHPUnit 12.",
      } satisfies LocalizedText,
    },
    {
      name: "Website Iklan JMRB — Tol Purbaleunyi Ad Portal & Roadside Simulator (Demo)",
      url: "https://website-iklan-jmrb.vercel.app/",
      urlLabel: "website-iklan-jmrb.vercel.app",
      stack: "Laravel 13.48, PHP 8.3, Vite 8.4, Bootstrap 5.3, Yajra DataTables v13, Leaflet + OSRM, Neon Postgres, Vercel PHP",
      summary: {
        en: "My 2022 internship project modernized in 2026 (Laravel 9 to 13.48) as a portfolio prototype with demo data — not an official system, not used by JMRB, and unrelated to JMRB's current live site: features 6 Service classes, 24 B-Tree DB indexes, highway-snapped Leaflet + OSRM Tol Purbaleunyi maps (88.5 km, 40 m roadside simulator), dual Admin/Tenant panels, Survey Calendar, Chat/Forum, unified auth, and dynamic DB SMTP on Vercel + Neon Postgres.",
        id: "Proyek magang 2022 yang diperbarui ulang di 2026 (Laravel 9 ke 13.48) — dibuat sebagai prototipe portofolio dengan data demo, bukan sistem resmi, belum/tidak digunakan oleh JMRB, dan tidak ada sangkut pautnya dengan web JMRB sekarang: mencakup 6 kelas Service, 24 indeks B-Tree, peta Leaflet + OSRM Tol Purbaleunyi (88,5 km, simulator 40 m), panel Admin/Tenant, Kalender Survei, Chat/Forum, login terpadu, dan SMTP dinamis di Vercel + Neon Postgres.",
      } satisfies LocalizedText,
    },
    {
      name: "Footballnesia — Global Football Stats, Formations & Admin Portal",
      url: "https://football-stats-cdhs.vercel.app/",
      urlLabel: "football-stats-cdhs.vercel.app",
      stack: "Laravel 12, Inertia.js v2, React 19, TypeScript, Tailwind CSS 4, shadcn/ui, MySQL/SQLite, Vercel PHP",
      summary: {
        en: "Modernized a legacy procedural PHP football app into a full-stack Laravel 12 + React 19 platform syncing 5 leagues, 96 clubs, 3,055 players, and 1,077 fixtures via a swappable FootballDataProvider contract; features interactive visual Starting XI pitch formations, club formation history, a cross-league Statistics Hub, role-based Admin Panel, and 29 passing PHPUnit tests.",
        id: "Modernisasi aplikasi sepak bola PHP prosedural lama menjadi platform Laravel 12 + React 19 dengan sinkronisasi 5 liga, 96 klub, 3.055 pemain, dan 1.077 laga melalui kontrak FootballDataProvider; dilengkapi visualisasi formasi Starting XI di lapangan, riwayat formasi klub, Statistics Hub lintas liga, panel admin berbasis peran, dan 29 tes PHPUnit.",
      } satisfies LocalizedText,
    },
    {
      name: "SIBKAT Cianjur — Regional Asset GIS & Public Aspiration Prototype (Demo · Dummy Data)",
      url: "https://bkad-cianjur.vercel.app/",
      urlLabel: "bkad-cianjur.vercel.app",
      stack: "Laravel 13, Inertia.js v2, React 19, TypeScript, Leaflet GeoJSON, Chart.js",
      summary: {
        en: "Independent portfolio demo populated with dummy data (not an official or active local government system): features a 32-district GeoJSON choropleth with 3-level District → Village → Asset drill-down, Chart.js KPIs, CSV/JSON exports, CAPTCHA-protected citizen aspirations with GPS MapPicker, plus an admin panel with bulk CSV import, maintenance automation, 3-role RBAC, runtime SMTP queues, and audit logs.",
        id: "Aplikasi demo portofolio mandiri menggunakan data dummy (bukan sistem resmi dan belum/tidak digunakan oleh Pemda): dilengkapi peta GeoJSON 32 kecamatan dengan drill-down 3 tingkat Kecamatan → Desa → Aset, grafik Chart.js, export CSV/JSON, aspirasi warga dengan MapPicker GPS & CAPTCHA, serta panel admin dengan import CSV massal, otomasi maintenance, RBAC 3 peran, antrean SMTP, dan audit log.",
      } satisfies LocalizedText,
    },
  ],
  education: {
    degree: {
      en: "Bachelor of Information Systems",
      id: "Sarjana Sistem Informasi (S.Kom.)",
    } satisfies LocalizedText,
    institution: "Telkom University",
    period: "2019 – 2024",
    gpaLabel: { en: "GPA", id: "IPK" } satisfies LocalizedText,
    gpa: "3.56 / 4.00",
    finalProjectLabel: {
      en: "Final Project",
      id: "Tugas Akhir",
    } satisfies LocalizedText,
    finalProject: {
      en: "Design of a Crowdsourcing-Based Website for Umrah Package Booking using the Iterative Incremental Method (Verification Module)",
      id: "Perancangan Website Crowdsourcing Pemesanan Paket Umrah Menggunakan Metode Iterative Incremental (Modul Verifikasi)",
    } satisfies LocalizedText,
  },
  certifications: [
    {
      title: {
        en: "Internship Certificate",
        id: "Sertifikat Magang",
      },
      issuer: "PT. Jasamarga Related Business (2022)",
    },
    {
      title: {
        en: "EF Standard English Test (EF SET)",
        id: "EF Standard English Test (EF SET)",
      },
      issuer: "June 2024",
    },
  ] satisfies ResumeCertification[],
  organizations: [
    {
      role: { en: "Logistics Coordinator", id: "Koordinator Logistik" },
      org: "Komunitas Cianjuran Telkom University",
      period: { en: "Jan 2020 – Jan 2021", id: "Jan 2020 – Jan 2021" },
    },
    {
      role: { en: "HRD Division Member", id: "Anggota Divisi HRD" },
      org: "Komunitas Cianjuran Telkom University",
      period: { en: "Feb 2021 – Feb 2022", id: "Feb 2021 – Feb 2022" },
    },
    {
      role: {
        en: "Public Relations & Documentation Member",
        id: "Anggota Humas & Dokumentasi",
      },
      org: "Creation, Bandung",
      period: { en: "Oct 2021 – Dec 2021", id: "Okt 2021 – Des 2021" },
    },
  ] satisfies ResumeOrganization[],
}
