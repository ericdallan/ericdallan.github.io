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
  location: {
    en: "Bekasi, Jawa Barat, Indonesia (Hometown: Cianjur, Jawa Barat)",
    id: "Bekasi, Jawa Barat, Indonesia (Asal: Cianjur, Jawa Barat)",
  } satisfies LocalizedText,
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
      items: "PHP (8.2–8.3), JavaScript, TypeScript, HTML/CSS, SQL",
    },
    {
      label: { en: "Frameworks", id: "Framework" },
      items:
        "Laravel (5.8–13), Livewire 3, Inertia.js, React 19, Three.js / R3F, Fabric.js, Zustand, Alpine.js, Tailwind CSS 4, Bootstrap",
    },
    {
      label: { en: "Tools", id: "Tools" },
      items:
        "Git/GitHub, Sourcetree, VS Code, Vite 8, Laragon, Postman, Vercel, PHPUnit, Vitest, PHPExeDesktop, InnoSetup",
    },
    {
      label: { en: "Data & BI", id: "Data & BI" },
      items: "MySQL, PostgreSQL (Neon), SQLite, IndexedDB, Pentaho, Tableau",
    },
    {
      label: { en: "Design", id: "Desain" },
      items: "Figma, Draw.io",
    },
    {
      label: { en: "Other", id: "Lainnya" },
      items:
        "UML Diagrams, REST APIs, Leaflet.js, Chart.js, Tabulator, Yajra DataTables, OpenSpout, PhpSpreadsheet, DomPDF",
    },
  ] satisfies ResumeSkillRow[],
  experience: [
    {
      role: { en: "Full Stack Web Developer", id: "Full Stack Web Developer" },
      company: "PT. Niramas Utama Tbk, Bekasi, Indonesia",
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
                text: "Engineered background schedulers and automated IMAP email ticket retrieval (with reply threading and spam filtering) on configurable intervals.",
              },
              {
                text: "Implemented issue escalation, CAR compliance, and multi-level approval workflows with real-time notifications and DB-driven email templates.",
              },
              {
                text: "Built an SAP MM03 material naming governance tool enforcing strict 40-character limits across 5 naming groups and multiple plants.",
              },
            ],
            id: [
              {
                text: "Membangun background scheduler dan penarikan tiket email IMAP otomatis (lengkap dengan pengelompokan balasan dan filter spam) pada interval yang dapat diatur.",
              },
              {
                text: "Mengimplementasikan eskalasi isu, kepatuhan CAR, dan alur persetujuan bertingkat dengan notifikasi real-time serta template email dinamis.",
              },
              {
                text: "Membangun sistem standardisasi penamaan material SAP MM03 dengan validasi batas 40 karakter untuk 5 grup penamaan lintas plant.",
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
                text: "Built real-time KPI dashboards for omnichannel ticket status (Web, Email, Direct Message), developer SLA tracking, and SAP material completion.",
              },
              {
                text: "Enhanced an internal developer timeline module with a bi-directional Tabulator live grid and dynamic weekly Gantt-chart Excel exports.",
              },
              {
                text: "Integrated Leaflet.js maps with Data Engineers for GPS fleet tracking, 7-type route anomaly visualization, and interactive trip analysis.",
              },
            ],
            id: [
              {
                text: "Membangun dashboard KPI real-time untuk status tiket omnichannel (Web, Email, Direct Message), pemantauan SLA developer, dan progres kelengkapan material SAP.",
              },
              {
                text: "Mengembangkan modul timeline proyek dengan live grid interaktif Tabulator dua arah serta ekspor laporan Excel Gantt-chart mingguan berumus aktif.",
              },
              {
                text: "Mengintegrasikan peta Leaflet.js bersama tim Data Engineer untuk pelacakan GPS armada, visualisasi 7 tipe anomali rute, dan analisis perjalanan interaktif.",
              },
            ],
          },
        },
        {
          heading: {
            en: "Document, Internal Audit & Governance",
            id: "Manajemen Dokumen & Audit Internal",
          },
          bullets: {
            en: [
              {
                text: "Built a multi-entity SOP & Internal Audit portal across 3 subsidiaries featuring watermarked signed-URL PDF previews, version control, Data-Version Access Control (DVAC), and a 4x4 Residual Risk Matrix.",
              },
              {
                text: "Implemented bulk document matching and high-volume streaming Excel import/export pipelines using OpenSpout and PhpSpreadsheet.",
              },
            ],
            id: [
              {
                text: "Membangun portal SOP & Audit Internal untuk 3 anak perusahaan dengan preview PDF ber-watermark (signed URL), kontrol versi, Data-Version Access Control (DVAC), dan matriks risiko 4x4.",
              },
              {
                text: "Mengimplementasikan pencocokan dokumen massal serta proses import/export Excel streaming skala besar menggunakan OpenSpout dan PhpSpreadsheet.",
              },
            ],
          },
        },
        {
          heading: { en: "UI/UX & Integration", id: "UI/UX & Integrasi" },
          bullets: {
            en: [
              {
                text: "Redesigned customer portals, corporate landing pages, and HRMS SSO authentication flows to improve daily usability.",
              },
              {
                text: "Refactored website architecture for seamless cross-domain navigation between corporate and investor portals.",
              },
            ],
            id: [
              {
                text: "Mendesain ulang portal layanan pelanggan, landing page korporat, dan integrasi login SSO HRMS untuk kemudahan akses pengguna.",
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
                text: "Implemented multi-axis Role-Based Access Control (RBAC) across role, position, subsidiary, and department scopes via custom middleware.",
              },
              {
                text: "Built a 3-step email OTP password recovery flow, audit/mail logs, and administration panels for system settings and user management.",
              },
            ],
            id: [
              {
                text: "Mengimplementasikan Role-Based Access Control (RBAC) multi-dimensi (peran, jabatan, entitas PT, dan departemen) menggunakan custom middleware.",
              },
              {
                text: "Membangun alur pemulihan password OTP email 3 tahap, log aktivitas/email, serta panel administrasi pengaturan sistem dan pengguna.",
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
      company: "PT. Integrasindo Multi Kreasi, Cianjur, Indonesia",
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
                text: "Engineered a POS-to-Accounting synchronization engine that converts cashier sales into balanced double-entry journals automatically, using pessimistic row locking to prevent race conditions.",
              },
              {
                lead: "Dynamic Stock & Hybrid POS",
                text: "Built real-time multi-warehouse stock logic across sales, purchases, and returns, plus a Hybrid Retail & PPOB Cashier variant combining retail margins and agency fees in one invoice.",
              },
              {
                lead: "Inventory Valuation",
                text: "Implemented Weighted Average Cost (WAC) inventory valuation to recalculate asset values accurately on every incoming stock transaction.",
              },
              {
                lead: "Product Security & Licensing",
                text: "Built an internal Laravel 12 licensing portal (with Email OTP 2FA, live online user tracking, and CSV/Excel/PDF reports) paired with offline client middleware supporting 5 product editions, 5 duration tiers (Trial to Lifetime), and offline password-recovery keys.",
              },
            ],
            id: [
              {
                lead: "Integrasi Sistem Otomatis",
                text: "Merancang mesin sinkronisasi yang mengonversi transaksi kasir (POS) menjadi jurnal akuntansi otomatis dengan pessimistic row locking untuk mencegah bentrok data.",
              },
              {
                lead: "Stok Dinamis & Kasir Hybrid",
                text: "Membangun logika stok multi-gudang real-time (penjualan, pembelian, retur) serta varian Kasir Hybrid Retail & PPOB yang menggabungkan laba barang dan komisi agen dalam satu struk.",
              },
              {
                lead: "Valuasi Persediaan (WAC)",
                text: "Mengimplementasikan metode Weighted Average Cost (WAC) agar nilai aset persediaan selalu terhitung akurat setiap ada stok masuk.",
              },
              {
                lead: "Keamanan Produk & Lisensi",
                text: "Membangun portal lisensi internal Laravel 12 (dengan Email OTP 2FA, pantau user online, dan ekspor CSV/Excel/PDF) beserta middleware aplikasi klien yang mendukung 5 varian produk, 5 mode durasi offline (Trial–Lifetime), serta generator kunci lupa password offline.",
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
                text: "Orchestrated four Accounting editions (Basic, Full/Lengkap, Retail, and Manufacturing) plus POS from a structured codebase with strict Database Transactions.",
              },
              {
                lead: "Hybrid Desktop & Code Protection",
                text: "Built a custom 6-layer PHP source code obfuscator and packaged web applications into standalone offline Windows installers (.exe) using PHPExeDesktop and InnoSetup.",
              },
              {
                lead: "Background Data Synchronization",
                text: "Developed a throttled background sync mechanism so local cashier terminals exchange data smoothly without slowing down checkout.",
              },
              {
                lead: "Company Profile & Environment Management",
                text: "Developed and deployed the official company profile website (inniakundigi.co.id) showcasing company products and services, alongside public POS & Accounting demo servers and a QA staging environment.",
              },
            ],
            id: [
              {
                lead: "Skalabilitas Produk",
                text: "Mengelola empat varian paket Akuntansi (Basic, Lengkap, Retail, dan Manufaktur) serta POS dengan konsistensi Database Transactions.",
              },
              {
                lead: "Desktop Offline & Proteksi Kode",
                text: "Membuat obfuscator source code PHP 6 lapis dan mengemas aplikasi web menjadi installer desktop Windows offline (.exe) menggunakan PHPExeDesktop dan InnoSetup.",
              },
              {
                lead: "Sinkronisasi Latar Belakang",
                text: "Mengembangkan sinkronisasi data otomatis dengan pengaturan jeda beban (throttling) agar transaksi kasir tetap responsif.",
              },
              {
                lead: "Company Profile & Manajemen Server",
                text: "Mengembangkan dan men-deploy website Company Profile perusahaan (inniakundigi.co.id) yang menampilkan produk serta layanan perusahaan, sekaligus mengelola server demo POS & Akuntansi dan server staging QA.",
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
      name: "MerchStudio — Client-Side 2D/3D Apparel & Merch Design Simulator",
      url: "https://merch-studio-one.vercel.app/",
      urlLabel: "merch-studio-one.vercel.app",
      stack: "React 19, Vite 8, TypeScript, Fabric.js v7, Three.js / React Three Fiber, Zustand, IndexedDB, Tailwind CSS 4, Vitest",
      summary: {
        en: "Zero-backend browser apparel studio supporting 6 garments (front & back), draggable multi-zone print areas, curved typography (18 fonts), client-side BFS flood-fill background removal, real-time On-Model photo try-on, hollow 360° 3D garment meshes with .webm video capture, live print-DPI & WCAG ink-contrast QA, hybrid localStorage + IndexedDB storage with orphan GC, and 2x Mockup PNG / 3x DTG PNG / Vector SVG exports.",
        id: "Studio desain apparel 100% di browser tanpa backend untuk 6 produk (depan & belakang): dilengkapi zona cetak multi-area fleksibel, teks melengkung (18 font), hapus background 1 klik (BFS flood-fill), try-on foto model, preview 3D 360° berongga + rekam video .webm, cek kualitas DPI & kontras tinta WCAG, penyimpanan localStorage + IndexedDB dengan pembersih aset otomatis, serta ekspor Mockup 2x, PNG DTG 3x, dan Vector SVG.",
      } satisfies LocalizedText,
    },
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
