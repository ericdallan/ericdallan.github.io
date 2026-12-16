import type { CaseStudy, LiveDemoItem } from "@/types/portfolio"

export const LIVE_DEMOS: LiveDemoItem[] = [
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
]
