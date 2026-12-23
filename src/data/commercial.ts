import type { CaseStudy, LiveDemoItem } from "@/types/portfolio"

export const LIVE_DEMOS: LiveDemoItem[] = [
  {
    id: "website-iklan-jmrb",
    tag: { en: "Laravel 13 · Neon PG", id: "Laravel 13 · Neon PG" },
    title: {
      en: "Website Iklan JMRB — Toll Road Ad Portal & Simulator",
      id: "Website Iklan JMRB — Portal Iklan Tol & Simulator",
    },
    description: {
      en: "Modernized advertising & utility booking portal for the Tol Purbaleunyi (88.5 km) corridor — upgraded from Laravel 9 to Laravel 13.48 + Vite 8 + Neon Postgres with highway-snapped Leaflet OSRM maps, dual Admin/Tenant panels, and dynamic SMTP.",
      id: "Portal pemesanan iklan & utilitas koridor Tol Purbaleunyi (88,5 km) hasil modernisasi dari Laravel 9 ke Laravel 13.48 + Vite 8 + Neon Postgres dengan peta Leaflet OSRM, panel ganda Admin/Tenant, dan SMTP dinamis.",
    },
    disclaimer: {
      en: "Note: Modernized portfolio demo based on my 2022 JMRB internship project — running on seeded demo data, not the live corporate system.",
      id: "Catatan: Demo portofolio hasil modernisasi proyek magang JMRB 2022 — menggunakan data demo, bukan sistem produksi resmi perusahaan.",
    },
    features: {
      en: [
        "88.5 km OSRM Toll Map",
        "40m Roadside Ad Simulator",
        "Admin & Tenant Panels",
        "Survey Calendar & BA Upload",
        "Chat Room & Forum",
        "Neon Postgres + 24 Indexes",
      ],
      id: [
        "Peta Tol OSRM 88,5 km",
        "Simulator Iklan 40m",
        "Panel Admin & Tenant",
        "Kalender Survei & BA",
        "Chat Room & Forum",
        "Neon Postgres + 24 Indeks",
      ],
    },
    href: "https://website-iklan-jmrb.vercel.app/",
    urlLabel: {
      en: "website-iklan-jmrb.vercel.app",
      id: "website-iklan-jmrb.vercel.app",
    },
    ctaLabel: { en: "Open live demo", id: "Buka demo langsung" },
  },
  {
    id: "footballnesia",
    tag: { en: "Sports Data · Live", id: "Data Bola · Live" },
    title: {
      en: "Footballnesia — Global Football Stats & Formations",
      id: "Footballnesia — Portal Statistik & Formasi Sepak Bola",
    },
    description: {
      en: "Full-stack football data, match formations, and statistics portal modernized from a legacy procedural PHP app into Laravel 12, Inertia.js v2, React 19, TypeScript, and shadcn/ui — deployed live on Vercel.",
      id: "Portal data sepak bola, formasi pertandingan, dan statistik full-stack hasil modernisasi PHP prosedural ke Laravel 12, Inertia.js v2, React 19, TypeScript, dan shadcn/ui — live di Vercel.",
    },
    features: {
      en: [
        "5 Leagues · 96 Clubs · 3,055 Players",
        "Visual Starting XI Pitch",
        "Club Formation History",
        "All-League Statistics Hub",
        "Decoupled Sync Provider",
        "Role-Based Admin Panel",
      ],
      id: [
        "5 Liga · 96 Klub · 3.055 Pemain",
        "Visual Formasi Starting XI",
        "Riwayat Formasi Klub",
        "Pusat Statistik Antar-Liga",
        "Provider Sync Terpisah",
        "Panel Admin Berbasis Peran",
      ],
    },
    href: "https://football-stats-cdhs.vercel.app/",
    urlLabel: {
      en: "football-stats-cdhs.vercel.app",
      id: "football-stats-cdhs.vercel.app",
    },
    ctaLabel: { en: "Open live demo", id: "Buka demo langsung" },
  },
  {
    id: "sibkat-cianjur",
    tag: { en: "Demo · Dummy Data", id: "Demo · Data Dummy" },
    title: {
      en: "SIBKAT Cianjur — Regional Asset & GIS Portal",
      id: "SIBKAT Cianjur — Portal Aset & GIS Daerah",
    },
    description: {
      en: "Independent demo prototype for regional asset mapping, maintenance tracking, and public aspirations — built with Laravel 13, Inertia.js v2, React 19, and Leaflet GeoJSON.",
      id: "Prototipe demo mandiri untuk pemetaan aset daerah, pelacakan pemeliharaan, dan aspirasi publik — dibangun dengan Laravel 13, Inertia.js v2, React 19, dan peta Leaflet GeoJSON.",
    },
    disclaimer: {
      en: "Note: Demo app running on seeded dummy data — not an official portal and not used in production by local government (Pemda).",
      id: "Catatan: Aplikasi demo dengan data dummy — bukan portal resmi dan belum/tidak digunakan oleh Pemda.",
    },
    features: {
      en: [
        "32-District GeoJSON Map",
        "3-Level Drill-Down",
        "Chart.js Analytics",
        "Citizen Aspirations + CAPTCHA",
        "Scoped RBAC & Audit Log",
        "CSV/JSON Export",
      ],
      id: [
        "Peta GeoJSON 32 Kecamatan",
        "Drill-Down 3 Tingkat",
        "Analitik Chart.js",
        "Aspirasi Publik + CAPTCHA",
        "RBAC Wilayah & Audit Log",
        "Export CSV/JSON",
      ],
    },
    href: "https://bkad-cianjur.vercel.app/",
    urlLabel: { en: "bkad-cianjur.vercel.app", id: "bkad-cianjur.vercel.app" },
    ctaLabel: { en: "Open live demo", id: "Buka demo langsung" },
  },
  {
    id: "akun-digi",
    tag: { en: "Accounting App", id: "Aplikasi Akuntansi" },
    title: { en: "inni Akun Digi", id: "inni Akun Digi" },
    description: {
      en: "Full-featured accounting application for business financial management — vouchers, general ledger, balance sheets, P&L reports, and real-time dashboards.",
      id: "Aplikasi keuangan bisnis lengkap — catat voucher, lihat buku besar, neraca, laporan laba rugi, dan dashboard real-time.",
    },
    features: {
      en: [
        "Voucher Management",
        "Balance Sheet",
        "AR & AP",
        "Stock & Production",
        "Import/Export Excel",
        "Real-time Dashboard",
      ],
      id: [
        "Manajemen Voucher",
        "Neraca Keuangan",
        "Piutang & Hutang",
        "Stok & Produksi",
        "Import/Export Excel",
        "Dashboard Real-time",
      ],
    },
    href: "https://demo.inniakundigi.co.id",
    urlLabel: { en: "demo.inniakundigi.co.id", id: "demo.inniakundigi.co.id" },
    ctaLabel: { en: "Open live demo", id: "Buka demo langsung" },
  },
  {
    id: "inni-pos",
    tag: { en: "Point of Sale", id: "Kasir (POS)" },
    title: { en: "inni POS", id: "inni POS" },
    description: {
      en: "Cashier system with multi-payment support (QRIS, e-wallet, cash), automatic stock deduction, multi-warehouse support, and shift sales reports.",
      id: "Sistem kasir dengan dukungan pembayaran multi-metode (QRIS, e-wallet, tunai), pengurangan stok otomatis, multi-gudang, dan laporan penjualan per shift.",
    },
    features: {
      en: [
        "Scan Barcode",
        "QRIS / E-Wallet",
        "Multi-Warehouse",
        "Sales Return",
        "Cash Flow Report",
        "Supplier Management",
      ],
      id: [
        "Scan Barcode",
        "QRIS / E-Wallet",
        "Multi-Gudang",
        "Retur Penjualan",
        "Laporan Arus Kas",
        "Manajemen Supplier",
      ],
    },
    href: "https://demo-pos.inniakundigi.co.id",
    urlLabel: {
      en: "demo-pos.inniakundigi.co.id",
      id: "demo-pos.inniakundigi.co.id",
    },
    ctaLabel: { en: "Open live demo", id: "Buka demo langsung" },
  },
  {
    id: "full-suite",
    tag: { en: "Full Version", id: "Versi Lengkap" },
    title: {
      en: "Accounting + POS Integrated",
      id: "Akuntansi + Kasir Terhubung Otomatis",
    },
    description: {
      en: "Complete business ecosystem — POS transactions automatically posted to double-entry accounting journals without manual input.",
      id: "Paket bisnis all-in-one — setiap transaksi di kasir langsung masuk ke jurnal akuntansi otomatis tanpa input ulang.",
    },
    features: {
      en: [
        "POS → Accounting Sync",
        "Backup & Restore DB",
        "Offline Desktop Mode",
        "License Protected",
      ],
      id: [
        "Sinkronisasi POS → Akuntansi",
        "Backup & Restore DB",
        "Mode Desktop Offline",
        "Dilindungi Lisensi",
      ],
    },
    href: "https://inniakundigi.co.id",
    urlLabel: { en: "inniakundigi.co.id", id: "inniakundigi.co.id" },
    ctaLabel: { en: "Open product site", id: "Buka situs produk" },
  },
]

export const COMMERCIAL_CASES: CaseStudy[] = [
  {
    slug: "sync",
    code: "01",
    tabLabel: { en: "POS Sync", id: "POS Sync" },
    category: { en: "System Integration", id: "Integrasi Sistem" },
    title: {
      en: "POS → Accounting Sync Engine",
      id: "POS → Accounting Sync Engine",
    },
    problem: {
      en: "POS transactions and accounting records lived in separate systems. Every sale had to be manually re-entered as a journal entry — creating risk of data mismatch and slow month-end closing.",
      id: "Transaksi POS dan pencatatan akuntansi berada di sistem yang berbeda. Setiap transaksi harus di-input ulang secara manual sebagai jurnal — rawan selisih data dan memperlambat tutup buku akhir bulan.",
    },
    built: {
      en: "Built a sync engine that maps each completed POS transaction to its corresponding double-entry journal (debit/credit) in real-time, without manual input.",
      id: "Saya membangun sync engine yang memetakan setiap transaksi POS ke entri jurnal akuntansi (debit/kredit) secara real-time, tanpa input manual.",
    },
    flowHeading: { en: "Architecture Flow", id: "Alur Sistem" },
    flows: [
      {
        steps: {
          en: [
            "POS Transaction",
            "Event Trigger",
            "Sync Engine",
            "Journal Entry",
            "Accounting DB",
          ],
          id: [
            "Transaksi POS",
            "Event Trigger",
            "Sync Engine",
            "Entri Jurnal",
            "DB Akuntansi",
          ],
        },
      },
    ],
    challenge: {
      en: "Race condition — simultaneous transactions caused duplicate or incomplete journal entries. Fixed with database-level pessimistic locking and transaction rollback to keep each sync atomic.",
      id: "Race condition — transaksi yang masuk bersamaan menyebabkan jurnal ganda atau tidak lengkap. Diatasi dengan pessimistic locking di level database dan rollback transaksi agar setiap sync bersifat atomik.",
    },
    stack: {
      en: [
        "PHP / Laravel",
        "MySQL",
        "DB Transactions",
        "Queue / Jobs",
        "Pessimistic Locking",
      ],
      id: [
        "PHP / Laravel",
        "MySQL",
        "DB Transactions",
        "Queue / Jobs",
        "Pessimistic Locking",
      ],
    },
    metrics: [
      {
        value: { en: "0", id: "0" },
        label: {
          en: "Data discrepancy between POS & accounting",
          id: "Selisih data antara POS & akuntansi",
        },
      },
      {
        value: { en: "100%", id: "100%" },
        label: {
          en: "Journal entries automated, zero manual input",
          id: "Jurnal otomatis 100%, tanpa input manual",
        },
      },
      {
        value: { en: "Faster", id: "Cepat" },
        label: {
          en: "Month-end reconciliation time drastically reduced",
          id: "Waktu rekonsiliasi akhir bulan berkurang drastis",
        },
      },
    ],
  },
  {
    slug: "wac",
    code: "02",
    tabLabel: { en: "WAC Inventory", id: "Stok WAC" },
    category: { en: "Inventory Engineering", id: "Manajemen Stok" },
    title: {
      en: "Weighted Average Cost Inventory Valuation",
      id: "Weighted Average Cost Inventory Valuation",
    },
    problem: {
      en: "Inventory values weren't updated when new stock arrived at different prices, making COGS figures inaccurate and balance sheets unreliable.",
      id: "Nilai stok tidak diperbarui saat barang masuk dengan harga berbeda, sehingga laporan HPP tidak akurat dan neraca tidak bisa diandalkan.",
    },
    built: {
      en: "Implemented WAC (Weighted Average Cost) valuation — every purchase transaction triggers a recalculation of the average unit cost across existing stock.",
      id: "Mengimplementasikan metode WAC (Weighted Average Cost) — setiap transaksi pembelian memicu kalkulasi ulang harga rata-rata per unit dari seluruh stok yang ada.",
    },
    flowHeading: { en: "WAC Formula", id: "Rumus WAC" },
    flows: [
      {
        operator: "formula",
        steps: {
          en: [
            "(Existing Stock × Old Avg Cost)",
            "(New Qty × New Price)",
            "(Total Qty)",
            "New Avg Cost",
          ],
          id: [
            "(Stok Ada × Harga Rata-rata Lama)",
            "(Qty Baru × Harga Baru)",
            "(Total Qty)",
            "Harga Rata-rata Baru",
          ],
        },
      },
    ],
    extraSection: {
      label: { en: "Transaction Coverage", id: "Jenis Transaksi yang Ditangani" },
      items: {
        en: [
          "Purchase → cost recalculation",
          "Sales → COGS deduction",
          "Purchase Return → reverse recalc",
          "Sales Return → stock restoration",
        ],
        id: [
          "Pembelian → kalkulasi ulang biaya",
          "Penjualan → pengurangan HPP",
          "Retur Pembelian → kalkulasi balik",
          "Retur Penjualan → pemulihan stok",
        ],
      },
    },
    challenge: {
      en: "Handling purchase returns — the average cost had to be recalculated proportionally, not just reversed by quantity. Floating-point precision was managed carefully to prevent value deviation from accumulating across transactions.",
      id: "Tantangan teknisnya ada di penanganan retur pembelian — harga rata-rata harus dikalkulasi ulang secara proporsional, bukan sekadar dikurangi kuantitasnya. Presisi floating-point dijaga ketat agar tidak terjadi deviasi nilai yang terakumulasi lintas transaksi.",
    },
    stack: {
      en: [
        "PHP / Laravel",
        "MySQL",
        "DB Transactions",
        "Decimal Precision Handling",
      ],
      id: [
        "PHP / Laravel",
        "MySQL",
        "DB Transactions",
        "Penanganan Presisi Desimal",
      ],
    },
    metrics: [
      {
        value: { en: "Real-time", id: "Real-time" },
        label: {
          en: "Asset value updated on every transaction",
          id: "Nilai aset diperbarui di setiap transaksi",
        },
      },
      {
        value: { en: "4", id: "4" },
        label: {
          en: "Transaction types handled (buy, sell, return×2)",
          id: "Jenis transaksi ditangani (beli, jual, retur×2)",
        },
      },
      {
        value: { en: "GAAP", id: "Standar" },
        label: {
          en: "Compliant with standard accounting principles",
          id: "Sesuai standar prinsip akuntansi",
        },
      },
    ],
  },
  {
    slug: "licensing",
    code: "03",
    tabLabel: { en: "Licensing", id: "Lisensi" },
    category: { en: "Product Security", id: "Keamanan Software" },
    title: {
      en: "Proprietary Software Licensing Ecosystem",
      id: "Proprietary Software Licensing Ecosystem",
    },
    problem: {
      en: "Distributed software had no copy protection. Clients could install it on any machine freely, and there was no internal record of which clients had been issued a license.",
      id: "Software yang didistribusikan tidak memiliki proteksi salinan. Klien bisa menginstalnya di mesin manapun secara bebas, dan tidak ada catatan internal klien mana yang sudah mendapat lisensi.",
    },
    built: {
      en: "Built two components: a secured internal web app for generating and managing license keys per client (with OTP 2FA), and a middleware layer embedded in every distributed app that validates the license on each launch.",
      id: "Membangun dua komponen: web app internal terproteksi untuk generate dan kelola kunci lisensi per klien (dengan OTP 2FA), dan middleware yang tertanam di setiap aplikasi untuk memvalidasi lisensi setiap kali aplikasi dibuka.",
    },
    flowHeading: { en: "System Architecture", id: "Alur Arsitektur" },
    flows: [
      {
        label: { en: "License Issuance", id: "Penerbitan Lisensi" },
        steps: {
          en: [
            "Admin Login + OTP",
            "Generate Key",
            "Export CSV/Excel/PDF",
            "Deliver to Client",
          ],
          id: [
            "Login Admin + OTP",
            "Generate Kunci",
            "Ekspor CSV/Excel/PDF",
            "Kirim ke Klien",
          ],
        },
      },
      {
        label: { en: "Runtime Verification", id: "Validasi Runtime" },
        steps: {
          en: [
            "Client installs app",
            "App startup",
            "Middleware validates",
            "Allow / Block",
          ],
          id: [
            "Klien install aplikasi",
            "Aplikasi dibuka",
            "Middleware validasi",
            "Izinkan / Blokir",
          ],
        },
      },
    ],
    extraSection: {
      label: {
        en: "License Generator App — Feature Set",
        id: "Fitur Aplikasi Generate Lisensi",
      },
      items: {
        en: [
          "Login + OTP 2FA",
          "Generate license key",
          "View / detail per license",
          "Notes per client",
          "Export CSV / Excel / PDF",
          "Print license",
          "User management",
          "Activity log & Online monitoring",
        ],
        id: [
          "Login + OTP 2FA",
          "Generate kunci lisensi",
          "Detail & catatan per klien",
          "Ekspor CSV / Excel / PDF",
          "Cetak lisensi",
          "Manajemen pengguna",
          "Log aktivitas",
          "Monitoring pengguna online",
        ],
      },
    },
    challenge: {
      en: "License keys had to be device-specific — a key issued to Client A must not work on Client B's machine. Solved by encoding client and device parameters into the key, verified by the middleware on every launch.",
      id: "Kunci lisensi harus terikat ke perangkat spesifik — kunci milik Klien A tidak boleh bisa dipakai di mesin Klien B. Diselesaikan dengan mengenkode parameter klien dan perangkat ke dalam kunci, divalidasi middleware setiap kali aplikasi dibuka.",
    },
    stack: {
      en: [
        "PHP / Laravel",
        "Middleware",
        "OTP / 2FA",
        "Key Encoding / Hashing",
        "Device Fingerprinting",
        "Export (CSV / Excel / PDF)",
      ],
      id: [
        "PHP / Laravel",
        "Middleware",
        "OTP / 2FA",
        "Key Encoding / Hashing",
        "Device Fingerprinting",
        "Ekspor (CSV / Excel / PDF)",
      ],
    },
    metrics: [
      {
        value: { en: "2", id: "2" },
        label: {
          en: "Separate apps: Generator + Verifier middleware",
          id: "Aplikasi terpisah: Generator + Middleware verifikasi",
        },
      },
      {
        value: { en: "Per-client", id: "Per-klien" },
        label: {
          en: "Unique, non-transferable license keys",
          id: "Kunci lisensi unik, tidak bisa dipindah antar klien",
        },
      },
      {
        value: { en: "3", id: "3" },
        label: {
          en: "Export formats: CSV, Excel, PDF",
          id: "Format ekspor: CSV, Excel, PDF",
        },
      },
    ],
  },
  {
    slug: "obfuscation",
    code: "04",
    tabLabel: { en: "Code Protection", id: "Proteksi Kode" },
    category: { en: "Source Code Protection", id: "Proteksi Source Code" },
    title: {
      en: "Custom PHP Obfuscation Engine",
      id: "Custom PHP Obfuscation Engine",
    },
    problem: {
      en: "Distributed installers exposed the full PHP source — controllers, business logic, and service layer code could be extracted and read without any barrier.",
      id: "Installer yang didistribusikan mengekspos seluruh source PHP — controller, logika bisnis, dan service layer rentan diekstrak dan dibaca tanpa hambatan.",
    },
    built: {
      en: "Built a custom PHP obfuscation engine that runs automatically before each installer is packaged — scrambling variable names, encoding strings, injecting junk code, and minifying whitespace, while preserving Laravel's internal dependencies.",
      id: "Membangun engine obfuscation PHP kustom yang berjalan otomatis sebelum setiap installer dikemas — mengacak nama variabel, mengenkode string, menyisipkan kode palsu, dan minifikasi whitespace, sambil mempertahankan dependensi internal Laravel.",
    },
    flowHeading: { en: "Architecture Flow", id: "Alur Sistem" },
    flows: [
      {
        steps: {
          en: [
            "Laravel Source",
            "Pre-scan & Guard",
            "Obfuscation (6 layers)",
            "Protected Codebase",
          ],
          id: [
            "Source Laravel",
            "Pre-scan & Guard",
            "Obfuscation (6 lapisan)",
            "Kode Terproteksi",
          ],
        },
      },
    ],
    extraSection: {
      label: { en: "Protection Layers", id: "Lapisan Proteksi" },
      items: {
        en: [
          "Variable Name Scrambling",
          "String Encoding",
          "Array Key Encoding",
          "Junk Code Injection",
          "String Splitting",
          "Whitespace Minification",
        ],
        id: [
          "Pengacakan Nama Variabel",
          "Enkripsi String",
          "Encoding Array Key",
          "Penyisipan Kode Palsu",
          "Pemecahan String",
          "Minifikasi Whitespace",
        ],
      },
    },
    challenge: {
      en: "Ensuring obfuscation didn't break Laravel's internal dependencies — named arguments, specific variable names, and file structures must stay intact. Added a pre-scan step to whitelist framework-sensitive patterns in each file before any transformation runs.",
      id: "Tantangan utamanya adalah memastikan obfuscation tidak merusak dependensi internal Laravel — named arguments, nama variabel tertentu, dan struktur file harus tetap utuh. Ditambahkan tahap pre-scan untuk whitelist pola sensitif framework di setiap file sebelum transformasi dijalankan.",
    },
    stack: {
      en: [
        "PHP (Custom Script)",
        "Base64 Encoding",
        "Regex / Pattern Guards",
        "PHPExeDesktop",
        "InnoSetup",
      ],
      id: [
        "PHP (Custom Script)",
        "Base64 Encoding",
        "Regex / Pattern Guards",
        "PHPExeDesktop",
        "InnoSetup",
      ],
    },
    metrics: [
      {
        value: { en: "6", id: "6" },
        label: {
          en: "Protection layers applied per file",
          id: "Lapisan proteksi diterapkan per file",
        },
      },
      {
        value: { en: "2", id: "2" },
        label: {
          en: "Separate engines — POS & Accounting",
          id: "Engine terpisah — POS & Akuntansi",
        },
      },
      {
        value: { en: "0", id: "0" },
        label: {
          en: "Manual configuration needed per file",
          id: "Konfigurasi manual yang dibutuhkan per file",
        },
      },
    ],
  },
  {
    slug: "desktop",
    code: "05",
    tabLabel: { en: "Hybrid Desktop", id: "Desktop Offline" },
    category: { en: "Software Architecture", id: "Packaging Software" },
    title: {
      en: "Web App → Hybrid Desktop Packaging",
      id: "Web App → Hybrid Desktop Packaging",
    },
    problem: {
      en: "Clients in locations with no reliable internet needed the app to run offline, but the application was built on Laravel (web-based). They also expected a standard desktop install experience, not a manual server setup.",
      id: "Klien di lokasi tanpa internet stabil butuh aplikasi yang bisa berjalan offline, tapi aplikasinya dibangun di atas Laravel (berbasis web). Mereka juga mengharapkan pengalaman instalasi desktop standar, bukan setup server manual.",
    },
    built: {
      en: "Distributed the app as a Windows installer (.exe) that bundles the Laravel app, PHP runtime, and database together. Each installer includes embedded license middleware that validates on every launch.",
      id: "Mendistribusikan aplikasi sebagai installer Windows (.exe) yang mem-bundle aplikasi Laravel, PHP runtime, dan database sekaligus. Setiap installer menyertakan middleware lisensi yang memvalidasi setiap kali aplikasi dibuka.",
    },
    flowHeading: { en: "Packaging & Runtime Flow", id: "Proses Packaging & Lisensi" },
    flows: [
      {
        label: { en: "Packaging Pipeline", id: "Proses Packaging" },
        steps: {
          en: [
            "Laravel + PHP + SQLite/MySQL",
            "License Middleware",
            "Obfuscate Laravel",
            "PHPExeDesktop",
            "InnoSetup .exe",
          ],
          id: [
            "Laravel + PHP + SQLite/MySQL",
            "Middleware Lisensi",
            "Obfuscate Laravel",
            "PHPExeDesktop",
            "InnoSetup .exe",
          ],
        },
      },
      {
        label: { en: "License Flow Inside Desktop App", id: "Alur Cek Lisensi di Aplikasi" },
        steps: {
          en: [
            "App launched",
            "Middleware runs",
            "Read license key file",
            "Validate against device",
            "Allow / Block",
          ],
          id: [
            "Aplikasi dibuka",
            "Middleware berjalan",
            "Baca file kunci lisensi",
            "Validasi ke perangkat",
            "Izinkan / Blokir",
          ],
        },
      },
    ],
    challenge: {
      en: "Managing 4 product modules (Basic, Full, Retail, Manufacturing) — each with different features, DB schemas, and license tiers — without duplicating the codebase. Solved with a shared core, module-level feature flags, and separate migration sets per module.",
      id: "Mengelola 4 modul produk (Basic, Full, Retail, Manufacturing) — masing-masing dengan fitur, skema DB, dan tier lisensi berbeda — tanpa menduplikasi kodebase. Diselesaikan dengan core bersama, feature flag per modul, dan migration set terpisah per modul.",
    },
    stack: {
      en: [
        "PHP / Laravel",
        "PHPExeDesktop",
        "InnoSetup",
        "SQLite",
        "MySQL",
        "License Middleware",
        "Obfuscation Engine",
        "Feature Flags",
      ],
      id: [
        "PHP / Laravel",
        "PHPExeDesktop",
        "InnoSetup",
        "SQLite",
        "MySQL",
        "Middleware Lisensi",
        "Obfuscation Engine",
        "Feature Flags",
      ],
    },
    metrics: [
      {
        value: { en: "4", id: "4" },
        label: {
          en: "Independent installers, one per product module",
          id: "Installer terpisah untuk setiap modul produk",
        },
      },
      {
        value: { en: "Offline", id: "Offline" },
        label: {
          en: "Fully operational without internet connection",
          id: "Berjalan penuh tanpa koneksi internet",
        },
      },
      {
        value: { en: "Locked", id: "Terkunci" },
        label: {
          en: "Each copy tied to a specific client device",
          id: "Setiap salinan terkunci ke perangkat klien tertentu",
        },
      },
    ],
  },
  {
    slug: "sibkat-cianjur",
    code: "06",
    tabLabel: { en: "SIBKAT GIS", id: "SIBKAT GIS" },
    category: { en: "GovTech Concept · GIS Demo", id: "Konsep GovTech · Demo GIS" },
    title: {
      en: "SIBKAT Cianjur — Regional Asset GIS & Public Aspiration Platform",
      id: "SIBKAT Cianjur — Sistem Informasi Aset Daerah & Aspirasi Publik",
    },
    scopeBadge: {
      en: "Demo · Dummy Data",
      id: "Demo · Data Dummy",
    },
    liveUrl: "https://bkad-cianjur.vercel.app/",
    disclaimer: {
      en: "Demo prototype populated with dummy data — not an official government system and not claimed to be used by local government (Pemda).",
      id: "Aplikasi demo dengan data dummy — dibuat sebagai prototipe portofolio, bukan sistem resmi dan belum/tidak digunakan oleh Pemda.",
    },
    problem: {
      en: "Regional government asset inventories across 32 districts and 354+ villages lacked transparent geographic visibility, proactive maintenance scheduling for damaged assets, and an auditable channel for citizens to submit and track asset-related reports without exposing personal reporter details.",
      id: "Data aset daerah di 32 kecamatan dan 354+ desa sebelumnya belum memiliki pemetaan geografis yang transparan, pengawasan jadwal pemeliharaan aset rusak yang terpusat, maupun kanal aspirasi warga yang bisa dilacak publik sambil tetap menjaga privasi pelapor.",
    },
    built: {
      en: "Architected an end-to-end Laravel 13 + Inertia.js v2 + React 19 + TypeScript application combining a public transparency portal (Leaflet GeoJSON 32-district choropleth with 3-level District → Village → Asset drill-down, 4 Chart.js KPI visualizations, CSV/JSON public exports, and CAPTCHA-protected citizen aspirations with GPS MapPicker, auto-ticket ASP-YYYY-XXXX, masked reporter identity, and follow-up timeline) with a full BKAD Admin suite (executive 6-month maintenance trends, bulk CSV asset import, auto-condition update on completed maintenance, 3-role district-scoped RBAC, runtime encrypted SMTP + queued email templates, and permanent audit logs).",
      id: "Membangun aplikasi terpadu Laravel 13 + Inertia.js v2 + React 19 + TypeScript yang menggabungkan portal publik (peta choropleth GeoJSON 32 kecamatan dengan drill-down 3 tingkat Kecamatan → Desa → Aset, 4 grafik Chart.js, export CSV/JSON, serta formulir aspirasi warga dengan MapPicker GPS, CAPTCHA sesi, tiket otomatis ASP-YYYY-XXXX, masking privasi pelapor, dan riwayat tindak lanjut) dengan panel Admin BKAD (tren biaya maintenance 6 bulan, bulk import CSV, auto-update kondisi aset saat maintenance selesai, RBAC 3 peran berbasis wilayah, SMTP terenkripsi + antrean email, serta audit log permanen).",
    },
    flowHeading: { en: "Architecture Flow", id: "Alur Arsitektur" },
    flows: [
      {
        label: { en: "Public GIS & Aspiration Flow", id: "Alur GIS & Aspirasi Publik" },
        steps: {
          en: [
            "32-District GeoJSON",
            "3-Level Drill-Down",
            "MapPicker + CAPTCHA",
            "Ticket ASP-YYYY-XXXX",
            "Masked Public Timeline",
          ],
          id: [
            "GeoJSON 32 Kecamatan",
            "Drill-Down 3 Tingkat",
            "MapPicker + CAPTCHA",
            "Tiket ASP-YYYY-XXXX",
            "Riwayat Publik Aman",
          ],
        },
      },
      {
        label: { en: "Admin Governance & Serverless Preview", id: "Tata Kelola Admin & Preview Vercel" },
        steps: {
          en: [
            "Scoped 3-Role RBAC",
            "Bulk CSV & Maintenance",
            "Auto-Set Status Baik",
            "Encrypted SMTP Queue",
            "Audit Logs",
          ],
          id: [
            "RBAC 3 Peran Wilayah",
            "Import CSV & Maintenance",
            "Auto-Update Status Baik",
            "Antrean Email SMTP",
            "Audit Log",
          ],
        },
      },
    ],
    extraSection: {
      label: { en: "Key Capabilities", id: "Fitur Utama" },
      items: {
        en: [
          "32 Districts & 354+ Villages GIS",
          "Session CAPTCHA & Rate Limiting",
          "Auto-Condition Update on Maintenance",
          "Runtime Encrypted SMTP + Queue Jobs",
          "CSV / JSON Export & Print Reports",
          "Serverless Vercel PHP + Auto-Seed SQLite",
        ],
        id: [
          "GIS 32 Kecamatan & 354+ Desa",
          "CAPTCHA Sesi & Rate Limiting",
          "Auto-Update Kondisi saat Maintenance",
          "SMTP Terenkripsi + Antrean Email",
          "Export CSV / JSON & Cetak Laporan",
          "Preview Vercel PHP + Auto-Seed SQLite",
        ],
      },
    },
    challenge: {
      en: "Running a full Laravel 13 + Inertia React 19 application seamlessly both on local MySQL (Laragon) and as an always-live serverless preview on Vercel without breaking local config. Solved with isolated Vercel PHP bootstrap configuration that auto-migrates and seeds an ephemeral SQLite store on cold start while preserving MySQL + database queues for production deployments, paired with PHPUnit 11 unit/feature test coverage.",
      id: "Menjalankan aplikasi penuh Laravel 13 + Inertia React 19 secara mulus baik di MySQL lokal (Laragon) maupun sebagai live preview serverless di Vercel tanpa mengganggu konfigurasi lokal. Diselesaikan lewat bootstrap preview Vercel terpisah yang otomatis menjalankan migrasi & seeder SQLite saat cold start sambil tetap mendukung MySQL + queue worker di produksi, dilengkapi pengujian PHPUnit 11.",
    },
    stack: {
      en: [
        "PHP 8.3 / Laravel 13",
        "Inertia.js v2",
        "React 19 / TypeScript",
        "Tailwind CSS 4",
        "Radix UI",
        "Leaflet.js + GeoJSON",
        "Chart.js",
        "MySQL / SQLite",
        "PHPUnit 11",
      ],
      id: [
        "PHP 8.3 / Laravel 13",
        "Inertia.js v2",
        "React 19 / TypeScript",
        "Tailwind CSS 4",
        "Radix UI",
        "Leaflet.js + GeoJSON",
        "Chart.js",
        "MySQL / SQLite",
        "PHPUnit 11",
      ],
    },
    metrics: [
      {
        value: { en: "32 / 354+", id: "32 / 354+" },
        label: {
          en: "Districts & villages mapped on GeoJSON",
          id: "Kecamatan & desa terpetakan di GeoJSON",
        },
      },
      {
        value: { en: "3 Roles", id: "3 Peran" },
        label: {
          en: "District-scoped RBAC + Audit Logs",
          id: "RBAC berbasis wilayah + Audit Log",
        },
      },
      {
        value: { en: "Demo", id: "Demo" },
        label: {
          en: "Vercel preview running on dummy data",
          id: "Preview Vercel menggunakan data dummy",
        },
      },
    ],
  },
  {
    slug: "footballnesia",
    code: "07",
    tabLabel: {
      en: "Footballnesia",
      id: "Footballnesia",
    },
    category: {
      en: "Sports Data & Full-Stack Modernization",
      id: "Data Olahraga & Modernisasi Full-Stack",
    },
    title: {
      en: "Footballnesia — Global Football Stats & Visual Formations Portal",
      id: "Footballnesia — Portal Statistik Sepak Bola & Formasi Visual",
    },
    scopeBadge: {
      en: "Full-Stack Modernization · Live on Vercel",
      id: "Modernisasi Full-Stack · Live di Vercel",
    },
    liveUrl: "https://football-stats-cdhs.vercel.app/",
    problem: {
      en: "A legacy 2021 procedural PHP & Bootstrap football site suffered from fragmented role tables (separate admin/editor/user tables with plaintext passwords), static content, and no structured pipeline for fetching cross-country matches, formations, or player statistics without hitting external API rate limits.",
      id: "Aplikasi sepak bola PHP prosedural & Bootstrap lama (2021) memiliki tabel peran terpisah (admin/editor/user dengan password plaintext), konten statis, dan belum punya alur terstruktur untuk menarik data pertandingan lintas negara, formasi, maupun statistik pemain tanpa terkena batas rate-limit API eksternal.",
    },
    built: {
      en: "Re-architected from scratch into a service-layered Laravel 12 + Inertia.js v2 + React 19 + TypeScript + shadcn/ui platform syncing 5 leagues, 96 clubs, 3,055 player profiles, and 1,077 fixtures via a swappable FootballDataProvider contract. Features interactive visual Starting XI pitch formations, club formation history with W-D-L records, a cross-league Statistics Hub, and a unified policy-protected Admin Panel.",
      id: "Dibangun ulang menjadi platform Laravel 12 + Inertia.js v2 + React 19 + TypeScript + shadcn/ui berlapis service yang menyinkronkan 5 liga, 96 klub, 3.055 profil pemain, dan 1.077 laga lewat kontrak FootballDataProvider yang mudah diganti. Dilengkapi visualisasi formasi Starting XI di lapangan, riwayat formasi klub dengan rekor M-S-K, Statistics Hub lintas liga, serta panel admin berbasis policy terpadu.",
    },
    flowHeading: {
      en: "Data Sync, Visual Pitch & Serverless Pipeline",
      id: "Alur Sinkronisasi, Visual Pitch & Serverless",
    },
    flows: [
      {
        label: {
          en: "Decoupled Sync & Match Hydration Pipeline",
          id: "Alur Sinkronisasi & Hidrasi Pertandingan",
        },
        steps: {
          en: [
            "FootballDataProvider Contract",
            "Sync Leagues/Clubs/Fixtures",
            "On-Demand Lineup Fetch",
            "PitchFormation XI",
            "Clickable Player Profiles",
          ],
          id: [
            "Kontrak FootballDataProvider",
            "Sync Liga/Klub/Laga",
            "Fetch Lineup On-Demand",
            "Visual PitchFormation XI",
            "Profil Pemain Interaktif",
          ],
        },
      },
      {
        label: {
          en: "Analytics Hub, Admin RBAC & Serverless Vercel",
          id: "Hub Statistik, RBAC Admin & Serverless Vercel",
        },
        steps: {
          en: [
            "All-League Statistics Hub",
            "Club Formation History",
            "Unified RBAC Policies",
            "Vercel PHP /tmp Bootstrap",
            "29 PHPUnit Feature Tests",
          ],
          id: [
            "Statistics Hub Lintas Liga",
            "Riwayat Formasi Klub",
            "Policy RBAC Terpadu",
            "Bootstrap /tmp Vercel PHP",
            "29 Tes Fitur PHPUnit",
          ],
        },
      },
    ],
    extraSection: {
      label: { en: "Key Capabilities", id: "Fitur Utama" },
      items: {
        en: [
          "Visual Starting XI Pitch & Bench",
          "Club Most-Used Formation & W-D-L",
          "Cross-League Player & Club Leaderboards",
          "Swappable FootballDataProvider Interface",
          "Role-Protected Admin (Sync, Fixtures, News)",
          "Serverless Vercel PHP + SQLite Snapshot",
        ],
        id: [
          "Visual Lapangan Starting XI & Cadangan",
          "Formasi Terfavorit Klub & Rekor M-S-K",
          "Papan Peringkat Pemain & Klub Lintas Liga",
          "Interface FootballDataProvider Fleksibel",
          "Admin Berbasis Peran (Sync, Laga, Berita)",
          "Serverless Vercel PHP + Snapshot SQLite",
        ],
      },
    },
    challenge: {
      en: "Fetching cross-country matches, formations, and 3,000+ player records without hitting external API rate limits or breaking on Vercel's read-only serverless filesystem. Solved with a sync-and-cache provider pattern that hydrates detailed lineups on demand into relational tables, paired with a custom Vercel PHP entrypoint (api/index.php) that redirects Laravel storage to /tmp and copies the synced SQLite snapshot on cold start—verified by 29 passing PHPUnit tests (87 assertions).",
      id: "Menyajikan data pertandingan lintas negara, formasi, dan 3.000+ pemain tanpa terkena rate-limit API eksternal maupun gagal di filesystem read-only Vercel. Diselesaikan lewat pola sync-and-cache dengan hidrasi lineup on-demand ke tabel relasional, serta entrypoint Vercel PHP (api/index.php) yang mengarahkan storage Laravel ke /tmp dan menyalin snapshot SQLite tersinkronisasi saat cold start—terverifikasi 29 tes PHPUnit (87 assertions).",
    },
    stack: {
      en: [
        "PHP 8.3 / Laravel 12",
        "Inertia.js v2",
        "React 19 / TypeScript",
        "Tailwind CSS 4",
        "shadcn/ui (Radix)",
        "MySQL / SQLite",
        "Vercel PHP",
        "PHPUnit 11",
      ],
      id: [
        "PHP 8.3 / Laravel 12",
        "Inertia.js v2",
        "React 19 / TypeScript",
        "Tailwind CSS 4",
        "shadcn/ui (Radix)",
        "MySQL / SQLite",
        "Vercel PHP",
        "PHPUnit 11",
      ],
    },
    metrics: [
      {
        value: { en: "3,055", id: "3.055" },
        label: {
          en: "Player profiles & seasonal stats synced",
          id: "Profil & statistik pemain tersinkronisasi",
        },
      },
      {
        value: { en: "1,077", id: "1.077" },
        label: {
          en: "Fixtures & results across 5 leagues / 96 clubs",
          id: "Laga & hasil dari 5 liga / 96 klub",
        },
      },
      {
        value: { en: "29 Tests", id: "29 Tes" },
        label: {
          en: "PHPUnit feature & auth suite (87 assertions)",
          id: "PHPUnit feature & auth suite (87 assertions)",
        },
      },
    ],
  },
  {
    slug: "website-iklan-jmrb",
    code: "08",
    tabLabel: {
      en: "Iklan JMRB",
      id: "Iklan JMRB",
    },
    category: {
      en: "Toll Corridor GIS & Legacy Modernization",
      id: "GIS Koridor Tol & Modernisasi Legacy",
    },
    title: {
      en: "Website Iklan JMRB — Tol Purbaleunyi Ad Booking & Roadside Simulator",
      id: "Website Iklan JMRB — Portal Iklan Tol Purbaleunyi & Simulator Lokasi",
    },
    scopeBadge: {
      en: "Laravel 9 → 13.48 · Vercel + Neon Postgres",
      id: "Laravel 9 → 13.48 · Vercel + Neon Postgres",
    },
    liveUrl: "https://website-iklan-jmrb.vercel.app/",
    disclaimer: {
      en: "Modernized portfolio demo rebuilt from my 2022 JMRB internship project, running on Neon Postgres with seeded demo data (not the live corporate portal).",
      id: "Demo portofolio hasil modernisasi proyek magang JMRB 2022, berjalan di Neon Postgres dengan data demo (bukan portal resmi produksi perusahaan).",
    },
    problem: {
      en: "The original 2022 internship codebase ran on Laravel 9.19 / PHP 8.0 / Vite 3 with fat controllers, inline Blade styles, separate Admin/User login guards, unindexed tables, manual 10-row HTML tables, and manual text-only Zone/KM coordinate entry with no spatial validation.",
      id: "Kode proyek magang 2022 berjalan di Laravel 9.19 / PHP 8.0 / Vite 3 dengan fat controller, inline CSS di Blade, login Admin/User terpisah, tabel tanpa indeks, tabel HTML manual (limit 10 baris), serta input manual Zona/KM tanpa validasi spasial.",
    },
    built: {
      en: "Upgraded end-to-end to Laravel 13.48 (PHP 8.3), Vite 8.4, Bootstrap 5.3, and Yajra DataTables v13 with 6 dedicated Service classes, 24 B-Tree database performance indexes, and highway-snapped Leaflet + OSRM Tol Purbaleunyi maps (88.5 km, Zones I–III). Added a Guest 40 m roadside proximity simulator, click-to-place Tenant ad submission, Admin status map, collapsible dual panels, monthly Survey Calendar, consolidated Negotiation/Payment history tabs, redesigned Chat/Forum, unified auto-guard Login, and DB-driven Mail Settings & Templates — deployed live on Vercel PHP + Neon Postgres.",
      id: "Di-upgrade penuh ke Laravel 13.48 (PHP 8.3), Vite 8.4, Bootstrap 5.3, dan Yajra DataTables v13 dengan 6 kelas Service, 24 indeks B-Tree, serta peta Leaflet + OSRM yang menempel ke jalur Tol Purbaleunyi (88,5 km, Zona I–III). Dilengkapi simulator lokasi 40 m untuk tamu, peta klik-untuk-pasang bagi Tenant, peta status Admin, panel ganda collapsible, Kalender Survei bulanan, tab riwayat Negosiasi/Pembayaran, Chat & Forum baru, Login terpadu auto-guard, dan Pengaturan & Template Email berbasis database — live di Vercel PHP + Neon Postgres.",
    },
    flowHeading: {
      en: "Roadside Ad Placement & End-to-End Booking Flow",
      id: "Alur Simulasi Lokasi & Pemesanan Iklan Tol",
    },
    flows: [
      {
        label: {
          en: "Tol Purbaleunyi Spatial & Booking Workflow",
          id: "Alur Spasial & Pemesanan Tol Purbaleunyi",
        },
        steps: {
          en: [
            "OSRM Corridor Map (88.5 km)",
            "40m Proximity Check",
            "Auto-Fill Zone/KM/LatLng",
            "Survey Calendar + BA",
            "Negotiation → Payment",
          ],
          id: [
            "Peta Koridor OSRM (88,5 km)",
            "Cek Jarak 40m",
            "Auto-Isi Zona/KM/Koordinat",
            "Kalender Survei + BA",
            "Negosiasi → Pembayaran",
          ],
        },
      },
      {
        label: {
          en: "Service Architecture & Cloud Deployment",
          id: "Arsitektur Service & Cloud Deployment",
        },
        steps: {
          en: [
            "Unified Auto-Guard Auth",
            "6 Domain Services",
            "Yajra DataTables v13",
            "DB SMTP & Templates",
            "Vercel PHP + Neon PG",
          ],
          id: [
            "Login Terpadu Auto-Guard",
            "6 Domain Service",
            "Yajra DataTables v13",
            "SMTP & Template DB",
            "Vercel PHP + Neon PG",
          ],
        },
      },
    ],
    extraSection: {
      label: { en: "Key Capabilities", id: "Fitur Utama" },
      items: {
        en: [
          "Highway-Snapped Leaflet + OSRM Maps (Zones I–III)",
          "Guest 40 m Roadside Ad Placement Simulator",
          "Executive Admin & Customer Tenant Panels",
          "Monthly Survey Calendar & BA Survey Uploads",
          "Database-Driven SMTP Settings & Live Test Mail",
          "24 B-Tree Indexes + Neon Postgres SSL",
        ],
        id: [
          "Peta Leaflet + OSRM Jalur Tol (Zona I–III)",
          "Simulator Penempatan Iklan 40 m untuk Tamu",
          "Panel Eksekutif Admin & Panel Tenant",
          "Kalender Survei Bulanan & Upload BA Survei",
          "Pengaturan SMTP Database & Uji Kirim Email",
          "24 Indeks B-Tree + Neon Postgres SSL",
        ],
      },
    },
    challenge: {
      en: "Upgrading across four major Laravel versions (9 → 13) while migrating from local Laragon MySQL to serverless Vercel PHP + Neon Postgres (SSL, read-only filesystem, custom Neon env variable prefixes, and PostgreSQL port handling). Solved via clean Service Layer extraction, idempotent migrations + 24 composite/FK indexes, /tmp cache bootstrapping in api/index.php, and prefixed Neon DSN fallbacks in config/database.php.",
      id: "Melakukan upgrade lintas 4 versi mayor Laravel (9 → 13) sekaligus migrasi dari MySQL lokal Laragon ke serverless Vercel PHP + Neon Postgres (SSL, filesystem read-only, prefix env var Neon, dan port PostgreSQL). Diselesaikan lewat pemisahan Service Layer, migrasi idempoten + 24 indeks komposit/FK, bootstrap cache /tmp di api/index.php, serta fallback DSN Neon di config/database.php.",
    },
    stack: {
      en: [
        "PHP 8.3 / Laravel 13.48",
        "Vite 8.4 / Bootstrap 5.3",
        "Yajra DataTables v13",
        "Leaflet.js + OSRM",
        "Neon PostgreSQL",
        "Vercel PHP",
        "Laravel Scout / Sanctum 4",
        "PHPUnit 12",
      ],
      id: [
        "PHP 8.3 / Laravel 13.48",
        "Vite 8.4 / Bootstrap 5.3",
        "Yajra DataTables v13",
        "Leaflet.js + OSRM",
        "Neon PostgreSQL",
        "Vercel PHP",
        "Laravel Scout / Sanctum 4",
        "PHPUnit 12",
      ],
    },
    metrics: [
      {
        value: { en: "88.5 km", id: "88,5 km" },
        label: {
          en: "Tol Purbaleunyi corridor snapped on OSRM map",
          id: "Koridor Tol Purbaleunyi pada peta OSRM",
        },
      },
      {
        value: { en: "24 Indexes", id: "24 Indeks" },
        label: {
          en: "B-Tree DB indexes + 6 clean Service classes",
          id: "Indeks B-Tree + 6 kelas Service terstruktur",
        },
      },
      {
        value: { en: "L9 → L13", id: "L9 → L13" },
        label: {
          en: "4-major-version upgrade live on Vercel + Neon",
          id: "Upgrade 4 versi mayor live di Vercel + Neon",
        },
      },
    ],
  },
]
