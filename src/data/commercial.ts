import type { CaseStudy, LiveDemoItem } from "@/types/portfolio"

export const LIVE_DEMOS: LiveDemoItem[] = [
  {
    id: "merch-studio",
    tag: {
      en: "2D/3D Studio · Three.js",
      id: "Studio 2D/3D · Three.js",
    },
    experienceRef: {
      isWork: false,
      label: { en: "Personal Project", id: "Proyek Mandiri" },
    },
    title: {
      en: "MerchStudio — 2D/3D Apparel & Merch Design Simulator",
      id: "MerchStudio — Simulator Desain Apparel & Merch 2D/3D",
    },
    description: {
      en: "Browser-based custom apparel studio built with React 19, Fabric.js v7, and Three.js. Design across 6 garments (front & back) with custom print zones, curved text, 1-click background removal, On-Model photo try-on, 360° 3D spin + video capture, and print-ready PNG/SVG exports.",
      id: "Studio desain baju & merchandise di browser berbasis React 19, Fabric.js v7, dan Three.js. Dukung 6 jenis produk (depan & belakang) dengan zona cetak fleksibel, teks melengkung, hapus background 1 klik, try-on foto model, putar 3D 360° + rekam video, serta ekspor PNG/SVG siap cetak.",
    },
    disclaimer: {
      en: "Note: Independent portfolio project running 100% client-side in your browser (localStorage + IndexedDB). No server upload required; projects stay saved on your own device.",
      id: "Catatan: Proyek portofolio mandiri yang berjalan 100% di browser (localStorage + IndexedDB) tanpa backend. Gambar dan proyek tersimpan langsung di perangkat pengguna.",
    },
    features: {
      en: [
        "6 Garments (Front/Back)",
        "360° 3D + Video Capture",
        "On-Model Lookbook Try-On",
        "1-Click BG Removal",
        "Print DPI & Contrast QA",
        "3x DTG PNG & Vector SVG",
      ],
      id: [
        "6 Produk (Depan/Belakang)",
        "Putar 3D 360° + Rekam Video",
        "Try-On Foto Model",
        "Hapus Background 1 Klik",
        "Cek DPI & Kontras Cetak",
        "Ekspor 3x PNG & Vector SVG",
      ],
    },
    href: "https://merch-studio-one.vercel.app/",
    urlLabel: {
      en: "merch-studio-one.vercel.app",
      id: "merch-studio-one.vercel.app",
    },
    ctaLabel: { en: "Open live demo", id: "Buka demo langsung" },
  },
  {
    id: "smartpos-hybrid",
    tag: { en: "Retail + PPOB · Laravel 13", id: "Retail + PPOB · Laravel 13" },
    experienceRef: {
      isWork: true,
      path: "/experience",
      label: {
        en: "Work · PT. Integrasindo Multi Kreasi",
        id: "Pengalaman · PT. Integrasindo Multi Kreasi",
      },
    },
    title: {
      en: "SmartPOS Hybrid — Retail & PPOB Agency Cashier",
      id: "SmartPOS Hybrid — Kasir Toko Kelontong & Agen PPOB",
    },
    description: {
      en: "Hybrid POS and profit-tracking app for grocery stores that also sell PPOB, bank transfers, and courier services. Separates retail gross profit from agency admin fees in one invoice, with automatic stock/deposit alerts.",
      id: "Aplikasi kasir dan laba rugi untuk toko kelontong yang juga melayani PPOB, transfer bank, dan ekspedisi. Memisahkan laba barang retail dengan komisi jasa agen dalam satu struk, plus alert stok & deposit otomatis.",
    },
    disclaimer: {
      en: "Note: Hybrid Retail + PPOB POS developed under PT. Integrasindo Multi Kreasi. Hosted in Vercel demo mode with sample store data (resets on cold start).",
      id: "Catatan: Aplikasi kasir Retail + PPOB yang dikembangkan di PT. Integrasindo Multi Kreasi. Berjalan dalam mode demo di Vercel dengan data toko simulasi (reset saat cold start).",
    },
    features: {
      en: [
        "Dual Retail + PPOB Cart",
        "Auto Stock & Deposit Deduction",
        "Hybrid P&L Consolidation",
        "3-Type Store Expenses",
        "Owner Auto-Email Alerts",
        "Owner / Admin / Cashier RBAC",
      ],
      id: [
        "Keranjang Ganda Retail + PPOB",
        "Potong Stok & Deposit Otomatis",
        "Laporan Laba Rugi Hybrid",
        "3 Tipe Pengeluaran Toko",
        "Alert Email Otomatis ke Owner",
        "RBAC Owner / Admin / Kasir",
      ],
    },
    href: "https://kelontong-wandi.vercel.app/",
    urlLabel: {
      en: "kelontong-wandi.vercel.app",
      id: "kelontong-wandi.vercel.app",
    },
    ctaLabel: { en: "Open live demo", id: "Buka demo langsung" },
  },
  {
    id: "sistem-keuangan-keluarga",
    tag: { en: "Laravel 13 · Livewire 3", id: "Laravel 13 · Livewire 3" },
    experienceRef: {
      isWork: true,
      path: "/experience",
      label: {
        en: "Technical Interview · PT Niramas Utama",
        id: "Tes Teknis · PT Niramas Utama",
      },
    },
    title: {
      en: "Sistem Keuangan Keluarga — Family Finance & Approval Portal",
      id: "Sistem Keuangan Keluarga — Keuangan & Approval Workflow",
    },
    description: {
      en: "Family finance management app built with Laravel 13, Livewire 3, and Bootstrap 5. Handles income, expenses with private receipt uploads, fund request approvals, multi-sheet Excel pivot exports, and live PDF preview.",
      id: "Aplikasi manajemen keuangan keluarga dengan Laravel 13, Livewire 3, dan Bootstrap 5. Mengelola pemasukan, pengeluaran ber-struk privat, persetujuan pengajuan dana, export Excel Pivot multi-sheet, dan preview PDF langsung.",
    },
    disclaimer: {
      en: "Note: Built as a Full Stack Developer technical interview project for PT Niramas Utama and hosted in Vercel demo mode with sample data — not an official company system.",
      id: "Catatan: Dibuat sebagai proyek tes teknis Full Stack Developer untuk PT Niramas Utama dan berjalan dalam mode demo (data simulasi di Vercel) — bukan sistem resmi perusahaan.",
    },
    features: {
      en: [
        "Approval Lock (lockForUpdate)",
        "Private Receipt Storage",
        "Multi-Sheet Excel Pivot",
        "Live PDF Modal Preview",
        "Role-Based User Guide",
        "18 Passing PHPUnit Tests",
      ],
      id: [
        "Approval Aman (lockForUpdate)",
        "Struk di Private Storage",
        "Export Excel Pivot Multi-Sheet",
        "Preview PDF Langsung",
        "User Guide per Role + PDF",
        "18 Tes PHPUnit Lulus",
      ],
    },
    href: "https://sistem-keuangan-keluarga-alpha.vercel.app/",
    urlLabel: {
      en: "sistem-keuangan-keluarga-alpha.vercel.app",
      id: "sistem-keuangan-keluarga-alpha.vercel.app",
    },
    ctaLabel: { en: "Open live demo", id: "Buka demo langsung" },
  },
  {
    id: "website-iklan-jmrb",
    tag: { en: "Laravel 13 · Neon PG", id: "Laravel 13 · Neon PG" },
    experienceRef: {
      isWork: true,
      path: "/experience",
      label: {
        en: "Work · PT Jasamarga Related Business (2022 → 2026)",
        id: "Pengalaman · PT Jasamarga Related Business (2022 → 2026)",
      },
    },
    title: {
      en: "Website Iklan JMRB — Toll Road Ad Portal & Simulator",
      id: "Website Iklan JMRB — Portal Iklan Tol & Simulator",
    },
    description: {
      en: "Toll road ad booking portal for the 88.5 km Tol Purbaleunyi route. Upgraded from Laravel 9 to Laravel 13.48 with an interactive highway map simulator, separate Admin/Tenant panels, and Neon Postgres.",
      id: "Portal pemesanan iklan untuk jalur Tol Purbaleunyi (88,5 km). Di-upgrade dari Laravel 9 ke Laravel 13.48 dengan simulator lokasi di peta tol, panel Admin & Tenant, serta database Neon Postgres.",
    },
    disclaimer: {
      en: "Note: Built from my 2022 internship project and modernized in 2026 as a portfolio prototype using demo data only — not an official system, not used by JMRB, and unrelated to JMRB's current live website.",
      id: "Catatan: Proyek magang tahun 2022 yang diperbarui ulang di tahun 2026 — dibuat sebagai prototipe portofolio dengan data demo, bukan sistem resmi, belum/tidak digunakan oleh JMRB, dan tidak ada sangkut pautnya dengan web JMRB sekarang.",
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
    experienceRef: {
      isWork: false,
      label: { en: "Personal Project", id: "Proyek Mandiri" },
    },
    title: {
      en: "Footballnesia — Global Football Stats & Formations",
      id: "Footballnesia — Portal Statistik & Formasi Sepak Bola",
    },
    description: {
      en: "Football stats and match lineup portal built with Laravel 12, React 19, and shadcn/ui. Browse 5 leagues, 96 clubs, 3,055 player profiles, and visual Starting XI formations on a pitch.",
      id: "Portal statistik dan formasi sepak bola dengan Laravel 12, React 19, dan shadcn/ui. Lihat data 5 liga, 96 klub, 3.055 pemain, dan visual Starting XI langsung di lapangan.",
    },
    disclaimer: {
      en: "Note: Personal portfolio project modernized from a 2021 build. Match and player stats come from public feeds for demo purposes only — not affiliated with any official league or club.",
      id: "Catatan: Proyek portofolio pribadi hasil modernisasi web lama (2021 → 2026). Data pertandingan dan pemain diambil dari feed publik untuk demo statistik, bukan situs resmi liga atau klub mana pun.",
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
    experienceRef: {
      isWork: false,
      label: { en: "Personal Demo", id: "Demo Mandiri" },
    },
    title: {
      en: "SIBKAT Cianjur — Regional Asset & GIS Portal",
      id: "SIBKAT Cianjur — Portal Aset & GIS Daerah",
    },
    description: {
      en: "Demo web app for mapping regional assets across 32 districts, tracking repairs, and letting citizens submit GPS-tagged reports (built with Laravel 13, React 19, and Leaflet).",
      id: "Demo aplikasi peta aset daerah di 32 kecamatan, pemantauan perbaikan aset, dan laporan warga dengan titik GPS (dibangun dengan Laravel 13, React 19, dan Leaflet).",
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
    experienceRef: {
      isWork: true,
      path: "/experience",
      label: {
        en: "Work · PT. Integrasindo Multi Kreasi",
        id: "Pengalaman · PT. Integrasindo Multi Kreasi",
      },
    },
    title: { en: "inni Akun Digi", id: "inni Akun Digi" },
    description: {
      en: "Business accounting app covering transaction vouchers, general ledger, balance sheets, profit & loss reports, inventory, and live financial dashboards.",
      id: "Aplikasi pembukuan bisnis lengkap: catat voucher, buku besar, neraca, laba rugi, stok, sampai dashboard keuangan real-time.",
    },
    disclaimer: {
      en: "Note: Commercial product built during my role at PT. Integrasindo Multi Kreasi. The public demo uses sample business data for testing.",
      id: "Catatan: Produk komersial yang saya kembangkan di PT. Integrasindo Multi Kreasi. Demo publik menggunakan data simulasi untuk uji coba.",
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
    experienceRef: {
      isWork: true,
      path: "/experience",
      label: {
        en: "Work · PT. Integrasindo Multi Kreasi",
        id: "Pengalaman · PT. Integrasindo Multi Kreasi",
      },
    },
    title: { en: "inni POS", id: "inni POS" },
    description: {
      en: "Retail cashier app with barcode scanning, QRIS/e-wallet/cash checkout, automatic stock deduction across warehouses, and shift sales reports.",
      id: "Aplikasi kasir toko dengan scan barcode, pembayaran QRIS/e-wallet/tunai, potong stok otomatis antar gudang, dan laporan per shift.",
    },
    disclaimer: {
      en: "Note: Commercial product built during my role at PT. Integrasindo Multi Kreasi. The public demo runs on sample store data for testing.",
      id: "Catatan: Produk komersial yang saya kembangkan di PT. Integrasindo Multi Kreasi. Demo publik menggunakan data toko simulasi untuk uji coba.",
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
    experienceRef: {
      isWork: true,
      path: "/experience",
      label: {
        en: "Work · PT. Integrasindo Multi Kreasi",
        id: "Pengalaman · PT. Integrasindo Multi Kreasi",
      },
    },
    title: {
      en: "Accounting + POS Integrated",
      id: "Akuntansi + Kasir Terhubung Otomatis",
    },
    description: {
      en: "All-in-one POS and Accounting bundle where every cashier sale posts directly to accounting journals automatically, with offline Windows installer support. Links to the PT. Integrasindo Multi Kreasi company profile website (which I also built) showcasing all company products and services.",
      id: "Paket gabungan Kasir + Akuntansi: setiap penjualan di kasir otomatis jadi jurnal akuntansi, dan bisa jalan offline di Windows. Tautan ini menuju website Company Profile PT. Integrasindo Multi Kreasi (yang juga saya kembangkan) berisi info lengkap produk dan jasa perusahaan.",
    },
    disclaimer: {
      en: "Note: Links to the PT. Integrasindo Multi Kreasi company profile site (which I also developed), featuring full information on the products and services offered by the company.",
      id: "Catatan: Tautan menuju website Company Profile PT. Integrasindo Multi Kreasi yang juga saya kembangkan — di sana tersedia informasi lengkap produk dan jasa yang ditawarkan perusahaan.",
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
    experienceRef: {
      isWork: true,
      path: "/experience",
      label: {
        en: "PT. Integrasindo Multi Kreasi",
        id: "PT. Integrasindo Multi Kreasi",
      },
    },
    title: {
      en: "POS → Accounting Sync Engine",
      id: "POS → Accounting Sync Engine",
    },
    disclaimer: {
      en: "Developed during my role at PT. Integrasindo Multi Kreasi. Technical details are summarized for portfolio review without exposing proprietary client data.",
      id: "Dikembangkan saat bekerja di PT. Integrasindo Multi Kreasi. Detail teknis dirangkum untuk portofolio tanpa membuka data klien atau kode rahasia perusahaan.",
    },
    problem: {
      en: "Cashier sales and accounting books were completely separate. Staff had to re-type every sale as a journal entry by hand, which caused number mismatches and slowed down month-end closing.",
      id: "Aplikasi kasir dan pembukuan akuntansi dulu terpisah. Staf harus mencatat ulang setiap transaksi penjualan ke jurnal secara manual, jadi sering selisih angka dan bikin tutup buku akhir bulan lama.",
    },
    built: {
      en: "Built an automatic sync engine that turns every finished cashier transaction into a balanced debit/credit accounting journal right away, with zero manual re-entry.",
      id: "Saya membuat mesin sinkronisasi otomatis yang langsung mengubah setiap transaksi kasir selesai menjadi jurnal debit/kredit seimbang, tanpa perlu input ulang.",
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
      en: "When two cashiers checked out at the exact same second, the system sometimes created duplicate or half-written journals. I fixed this with database row locking (SELECT FOR UPDATE) and automatic rollbacks so each sync either finishes cleanly or cancels completely.",
      id: "Saat dua kasir melakukan transaksi di detik yang sama, jurnal kadang tercatat ganda atau terpotong. Saya atasi dengan row locking di database (SELECT FOR UPDATE) dan rollback otomatis supaya setiap transaksi pasti tercatat utuh.",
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
    experienceRef: {
      isWork: true,
      path: "/experience",
      label: {
        en: "PT. Integrasindo Multi Kreasi",
        id: "PT. Integrasindo Multi Kreasi",
      },
    },
    title: {
      en: "Weighted Average Cost Inventory Valuation",
      id: "Weighted Average Cost Inventory Valuation",
    },
    disclaimer: {
      en: "Developed during my role at PT. Integrasindo Multi Kreasi. Calculation flow is summarized for portfolio review without exposing proprietary source code.",
      id: "Dikembangkan saat bekerja di PT. Integrasindo Multi Kreasi. Alur perhitungan dirangkum untuk portofolio tanpa membuka source code rahasia perusahaan.",
    },
    problem: {
      en: "Whenever new stock arrived at a different supplier price, the system didn't update average item cost. That made profit margins and balance sheets inaccurate.",
      id: "Saat stok baru datang dengan harga beli berbeda, sistem tidak menghitung ulang harga modal rata-rata barang. Akibatnya laporan HPP dan neraca jadi meleset.",
    },
    built: {
      en: "Added Weighted Average Cost (WAC) calculation so every purchase, sale, or return automatically updates the real unit cost of remaining inventory.",
      id: "Saya terapkan perhitungan harga rata-rata tertimbang (WAC) agar setiap pembelian, penjualan, dan retur otomatis memperbarui nilai modal stok yang tersisa.",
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
      en: "Purchase returns couldn't just subtract stock quantity; the average unit cost had to be recalculated accurately without rounding errors adding up over time. I handled this with exact decimal arithmetic inside database transactions.",
      id: "Retur pembelian tidak bisa sekadar mengurangi jumlah stok; harga modal rata-rata harus dihitung ulang tanpa bikin selisih pembulatan menumpuk. Saya tangani dengan perhitungan desimal presisi di dalam database transaction.",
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
    scopeBadge: {
      en: "5 Product Editions · Offline License & Password Recovery",
      id: "5 Varian Produk · Lisensi & Reset Password Offline",
    },
    experienceRef: {
      isWork: true,
      path: "/experience",
      label: {
        en: "PT. Integrasindo Multi Kreasi",
        id: "PT. Integrasindo Multi Kreasi",
      },
    },
    title: {
      en: "Proprietary Software Licensing Ecosystem",
      id: "Proprietary Software Licensing Ecosystem",
    },
    disclaimer: {
      en: "Developed during my role at PT. Integrasindo Multi Kreasi. Cryptographic salts, signature formulas, and Machine ID formats are intentionally omitted to protect product licensing integrity.",
      id: "Dikembangkan saat bekerja di PT. Integrasindo Multi Kreasi. Kunci rahasia, rumus tanda tangan, dan format Machine ID sengaja tidak ditampilkan demi menjaga keamanan lisensi produk.",
    },
    problem: {
      en: "Because our POS and Accounting apps also ship as offline Windows installers across multiple editions, clients could copy one installer to extra PCs, unlock higher tiers, or get locked out with no internet to receive password-reset emails.",
      id: "Karena aplikasi POS dan Akuntansi kami juga dijual dalam versi desktop offline dengan beberapa varian paket, installer rawan disalin ke PC lain tanpa izin. Selain itu, klien offline yang lupa password tidak bisa menerima email reset seperti aplikasi web biasa.",
    },
    built: {
      en: "Built an internal Laravel 12 licensing portal (protected by 2-step Email OTP and Master/Staff roles) paired with an in-app verifier middleware. From a client's Machine ID, the portal auto-detects the exact product and edition (POS or Accounting Basic, Lengkap, Retail, Manufaktur), issues keys for 5 duration modes (Trial, Monthly, Yearly, Lifetime, or Custom days), generates offline password-recovery keys, and tracks team activity, live online admins, and filtered CSV/Excel/PDF reports.",
      id: "Saya membangun portal lisensi internal berbasis Laravel 12 (dilindungi login Email OTP 2 langkah dan pembagian akses Master/Staff) yang dipasangkan dengan middleware verifikasi di aplikasi klien. Dari Machine ID klien, portal otomatis mengenali produk dan paketnya (POS atau Akuntansi Basic, Lengkap, Retail, Manufaktur), menerbitkan lisensi untuk 5 pilihan durasi (Trial, Bulanan, Tahunan, Lifetime, atau Custom hari), membuat kunci pembuka lupa password offline, serta mencatat log aktivitas, status admin yang sedang online, dan laporan CSV/Excel/PDF.",
    },
    flowHeading: { en: "System Architecture", id: "Alur Arsitektur" },
    flows: [
      {
        label: { en: "License Issuance", id: "Penerbitan Lisensi" },
        steps: {
          en: [
            "Login + 6-Digit Email OTP",
            "Auto-Detect Edition from Machine ID",
            "Pick Duration (Trial–Lifetime)",
            "Print / Export CSV, XLSX, PDF",
          ],
          id: [
            "Login + Email OTP 6 Digit",
            "Deteksi Paket dari Machine ID",
            "Pilih Durasi (Trial–Lifetime)",
            "Cetak / Ekspor CSV, XLSX, PDF",
          ],
        },
      },
      {
        label: { en: "Offline Verification & Recovery", id: "Validasi & Pemulihan Offline" },
        steps: {
          en: [
            "Client App Startup",
            "Middleware Checks Device, Edition & Expiry",
            "Forgot Password → Send Reset Key",
            "Admin Issues One-Time Unlock Key",
          ],
          id: [
            "Aplikasi Klien Dibuka",
            "Middleware Cek Mesin, Paket & Masa Aktif",
            "Lupa Password → Kirim Reset Key",
            "Admin Terbitkan Kunci Pembuka",
          ],
        },
      },
    ],
    extraSection: {
      label: {
        en: "License & Recovery Portal — Key Capabilities",
        id: "Fitur Utama Portal Lisensi & Pemulihan",
      },
      items: {
        en: [
          "Rate-limited login + 6-digit Email OTP (5-min expiry)",
          "Auto-detect 5 editions (POS + Accounting Basic / Lengkap / Retail / Manufaktur)",
          "5 license durations: 7-day Trial, Monthly, Yearly, Custom days, Lifetime",
          "Offline Password Key Generator from client Reset Key",
          "Client notes, printable certificate & 12-month issuance analytics",
          "Filtered exports to CSV, styled Excel (PhpSpreadsheet) & A4 PDF (DomPDF)",
          "Master vs Staff roles, IP/User-Agent audit log & real-time online user tracking",
          "Artisan CLI commands for terminal key generation & lookup",
        ],
        id: [
          "Login dengan batas percobaan + Email OTP 6 digit (berlaku 5 menit)",
          "Deteksi otomatis 5 varian (POS + Akuntansi Basic / Lengkap / Retail / Manufaktur)",
          "5 pilihan masa aktif: Trial 7 hari, Bulanan, Tahunan, Custom hari, Lifetime",
          "Generator kunci pemulihan password offline dari Reset Key klien",
          "Catatan per klien, cetak lembar lisensi & grafik statistik 12 bulan",
          "Ekspor terfilter ke CSV, Excel rapi (PhpSpreadsheet) & PDF A4 (DomPDF)",
          "Hak akses Master vs Staff, log aktivitas IP/browser & pantau user online real-time",
          "Perintah Artisan CLI untuk buat & cari lisensi lewat terminal",
        ],
      },
    },
    challenge: {
      en: "Client machines often run 100% offline, so the app cannot ping a central server to check whether a key belongs to that PC, which Accounting edition was purchased, or when a subscription expires. I sealed the device identity, edition variant, and expiry date into a tamper-checked signature so any edited date, copied PC, or mismatched edition is rejected locally on startup.",
      id: "Komputer klien sering berjalan 100% offline, sehingga aplikasi tidak bisa bertanya ke server pusat apakah lisensi dipakai di PC yang benar, paket Akuntansi apa yang dibeli, atau kapan masa berlangganannya habis. Solusinya, identitas perangkat, varian paket, dan tanggal kedaluwarsa dikunci langsung dalam tanda tangan kunci, sehingga begitu disalin ke PC lain, dipakai di varian berbeda, atau dimanipulasi tanggalnya, aplikasi langsung menolak saat dibuka.",
    },
    stack: {
      en: [
        "Laravel 12 (PHP 8.2+)",
        "Tailwind CSS v4 (Vite)",
        "Email OTP 2FA & Rate Limiter",
        "Edition-Scoped Key Signing",
        "Offline Expiry & Password Recovery",
        "PhpSpreadsheet & DomPDF",
        "Cache Online Presence & Audit Logs",
      ],
      id: [
        "Laravel 12 (PHP 8.2+)",
        "Tailwind CSS v4 (Vite)",
        "Email OTP 2FA & Rate Limiter",
        "Penandatanganan Kunci per Varian",
        "Validasi Masa Aktif & Reset Password Offline",
        "PhpSpreadsheet & DomPDF",
        "Pantau User Online (Cache) & Log Audit",
      ],
    },
    metrics: [
      {
        value: { en: "5 Editions", id: "5 Varian" },
        label: {
          en: "POS + 4 Accounting tiers isolated per key",
          id: "POS + 4 paket Akuntansi terisolasi per kunci",
        },
      },
      {
        value: { en: "5 Durations", id: "5 Durasi" },
        label: {
          en: "Trial, Monthly, Yearly, Custom & Lifetime",
          id: "Trial, Bulanan, Tahunan, Custom & Lifetime",
        },
      },
      {
        value: { en: "100% Offline", id: "100% Offline" },
        label: {
          en: "Local device, expiry & password-reset verification",
          id: "Verifikasi mesin, masa aktif & reset password tanpa internet",
        },
      },
    ],
  },
  {
    slug: "obfuscation",
    code: "04",
    tabLabel: { en: "Code Protection", id: "Proteksi Kode" },
    category: { en: "Source Code Protection", id: "Proteksi Source Code" },
    experienceRef: {
      isWork: true,
      path: "/experience",
      label: {
        en: "PT. Integrasindo Multi Kreasi",
        id: "PT. Integrasindo Multi Kreasi",
      },
    },
    title: {
      en: "Custom PHP Obfuscation Engine",
      id: "Custom PHP Obfuscation Engine",
    },
    disclaimer: {
      en: "Developed during my role at PT. Integrasindo Multi Kreasi. Internal transformation rules are summarized without exposing proprietary protection scripts.",
      id: "Dikembangkan saat bekerja di PT. Integrasindo Multi Kreasi. Aturan transformasi internal dirangkum tanpa membuka script proteksi milik perusahaan.",
    },
    problem: {
      en: "Because the offline desktop installer shipped PHP files directly, anyone who opened the install folder could read and copy our business logic.",
      id: "Karena installer desktop offline menyertakan file PHP secara langsung, siapa pun yang membuka folder instalasi bisa membaca dan menyalin source code bisnis kami.",
    },
    built: {
      en: "Created a custom PHP obfuscation script that runs automatically before packaging each installer. It scrambles variable names, encodes strings, and strips formatting across 6 layers so the code is unreadable while still running normally.",
      id: "Saya membuat script obfuscation PHP sendiri yang otomatis jalan sebelum installer dikemas. Script ini mengacak nama variabel, menyamarkan teks, dan memadatkan kode dalam 6 lapis supaya sulit dibaca tapi tetap jalan normal.",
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
      en: "Blindly scrambling PHP code breaks Laravel features like named arguments and framework hooks. I added a pre-scan whitelist step that detects and protects framework-critical names before obfuscating each file.",
      id: "Mengacak kode PHP sembarangan bisa merusak fitur bawaan Laravel seperti named arguments. Saya tambahkan tahap pre-scan untuk melindungi pola penting Laravel sebelum file diacak.",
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
    experienceRef: {
      isWork: true,
      path: "/experience",
      label: {
        en: "PT. Integrasindo Multi Kreasi",
        id: "PT. Integrasindo Multi Kreasi",
      },
    },
    title: {
      en: "Web App → Hybrid Desktop Packaging",
      id: "Web App → Hybrid Desktop Packaging",
    },
    disclaimer: {
      en: "Developed during my role at PT. Integrasindo Multi Kreasi. Packaging architecture is summarized for portfolio review; installers are distributed only to licensed clients.",
      id: "Dikembangkan saat bekerja di PT. Integrasindo Multi Kreasi. Arsitektur packaging dirangkum untuk portofolio; file installer hanya didistribusikan ke klien berlisensi.",
    },
    problem: {
      en: "Many retail clients had unstable internet and needed our Laravel web app to work fully offline, with a simple next-next Windows installer instead of manual server setup.",
      id: "Banyak klien toko punya koneksi internet tidak stabil dan butuh aplikasi Laravel kami bisa jalan penuh secara offline, cukup klik installer Windows biasa tanpa ribet setup server.",
    },
    built: {
      en: "Packaged the Laravel app, PHP runtime, and local database into standalone Windows installers (.exe) using PHPExeDesktop and InnoSetup, complete with built-in license verification.",
      id: "Saya mengemas aplikasi Laravel, PHP runtime, dan database lokal menjadi file installer Windows (.exe) siap pakai lewat PHPExeDesktop dan InnoSetup, lengkap dengan cek lisensi di dalamnya.",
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
      en: "We sold 4 different editions (Basic, Full, Retail, Manufacturing) with different features and tables, and maintaining 4 copies of the code would be a nightmare. I kept one shared codebase controlled by module feature flags and separate migrations per edition.",
      id: "Kami menjual 4 paket berbeda (Basic, Full, Retail, Manufacturing) dengan fitur dan tabel berbeda, dan menyalin kode jadi 4 repo bakal susah dirawat. Saya pakai satu codebase utama yang diatur lewat feature flag dan migrasi terpisah per paket.",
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
    experienceRef: {
      isWork: false,
      label: { en: "Personal Demo", id: "Demo Mandiri" },
    },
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
      en: "Local asset lists across 32 districts and 354+ villages are hard to inspect in plain tables. Citizens also had no easy way to report damaged public facilities and track repairs without exposing their personal info.",
      id: "Daftar aset daerah di 32 kecamatan dan 354+ desa sulit dipantau kalau cuma berupa tabel biasa. Warga juga butuh cara mudah untuk melapor fasilitas rusak dan memantau perbaikannya tanpa data pribadinya terbuka ke publik.",
    },
    built: {
      en: "Built a demo portal using Laravel 13, Inertia.js, and React 19. Visitors can explore a 32-district map down to individual assets, view charts, and submit photo/GPS reports with a tracking ticket. Admins get bulk CSV import, maintenance tracking, 3-role regional access, and audit logs.",
      id: "Saya membuat prototipe portal dengan Laravel 13, Inertia.js, dan React 19. Pengunjung bisa melihat peta 32 kecamatan sampai detail aset, grafik ringkas, dan kirim laporan berkoordinat GPS yang dapat nomor tiket. Admin bisa import CSV massal, catat perbaikan, atur akses 3 peran wilayah, dan pantau audit log.",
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
      en: "Running a full Laravel + React app both on local MySQL and as a free serverless Vercel demo without breaking local settings. I added a separate Vercel bootstrap that auto-seeds an in-memory/tmp SQLite database on cold start, while keeping MySQL and queue workers intact for normal servers.",
      id: "Menjalankan aplikasi Laravel + React ini di MySQL lokal sekaligus sebagai live demo serverless di Vercel tanpa merusak setting lokal. Saya buat bootstrap khusus Vercel yang otomatis migrasi dan isi data dummy SQLite di /tmp saat start, sedangkan MySQL dan queue tetap normal untuk server biasa.",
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
    experienceRef: {
      isWork: false,
      label: { en: "Personal Project", id: "Proyek Mandiri" },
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
    disclaimer: {
      en: "Personal portfolio project modernized from a 2021 build. Match and player statistics are synced from public feeds for demonstration only — not affiliated with any official football league or club.",
      id: "Proyek portofolio pribadi hasil modernisasi web lama (2021 → 2026). Data laga dan statistik pemain diambil dari feed publik untuk demo saja — bukan situs resmi liga atau klub mana pun.",
    },
    problem: {
      en: "My old 2021 college football website used plain PHP with separate login tables, unencrypted passwords, and static HTML pages. It had no real way to pull live matches, formations, or player stats across leagues.",
      id: "Website sepak bola lama buatan saya tahun 2021 masih pakai PHP biasa dengan tabel login terpisah, password belum di-hash, dan halaman statis. Belum ada cara untuk menarik jadwal laga, formasi, atau statistik pemain lintas liga.",
    },
    built: {
      en: "Rebuilt it into a modern Laravel 12 + React 19 + shadcn/ui portal syncing 5 leagues, 96 clubs, 3,055 players, and 1,077 matches. Users can inspect visual Starting XI lineups on a pitch, browse club formation history, compare league stats, and admins can manage fixtures, news, and data syncs.",
      id: "Saya bangun ulang jadi portal Laravel 12 + React 19 + shadcn/ui yang menyimpan data 5 liga, 96 klub, 3.055 pemain, dan 1.077 pertandingan. Pengunjung bisa melihat formasi Starting XI langsung di visual lapangan, cek riwayat formasi klub, bandingkan statistik liga, dan admin bisa kelola jadwal, berita, serta sync data.",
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
      en: "Calling external football APIs on every page visit would be slow and hit daily rate limits, and Vercel's filesystem is read-only. I stored synced data in local relational tables, fetched detailed lineups only when a match is opened, and booted a synced SQLite snapshot in /tmp on Vercel (verified with 29 PHPUnit tests).",
      id: "Kalau memanggil API bola di tiap buka halaman pasti lambat dan kena batas kuota, ditambah Vercel punya filesystem read-only. Jadi data saya simpan dulu ke tabel database, lineup detail baru ditarik saat laga dibuka, dan di Vercel aplikasi menyalin snapshot SQLite ke /tmp (terverifikasi 29 tes PHPUnit).",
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
    experienceRef: {
      isWork: true,
      path: "/experience",
      label: {
        en: "PT Jasamarga Related Business (2022 → 2026)",
        id: "PT Jasamarga Related Business (2022 → 2026)",
      },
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
      en: "Built from my 2022 internship project and updated in 2026 as a portfolio prototype with demo data — not an official system, not used by JMRB, and unrelated to JMRB's current live systems.",
      id: "Proyek lama tahun 2022 yang diperbarui ulang di tahun 2026 — dibuat sebagai prototipe portofolio dengan data demo, bukan sistem resmi, belum/tidak digunakan oleh JMRB, dan tidak ada sangkut pautnya dengan web JMRB sekarang.",
    },
    problem: {
      en: "My 2022 internship project was stuck on Laravel 9 with bloated controllers, inline styles, separate login pages for admins and tenants, and plain text inputs for highway zones and KM markers with no map check.",
      id: "Proyek magang saya tahun 2022 masih pakai Laravel 9 dengan controller menumpuk, CSS inline di Blade, halaman login admin/tenant terpisah, dan input zona/KM tol manual tanpa peta sama sekali.",
    },
    built: {
      en: "Upgraded it to Laravel 13.48 (PHP 8.3) and Vite 8 with clean Service classes, separate collapsible Admin and Tenant panels, and interactive Tol Purbaleunyi maps (88.5 km). Guests can test roadside ad spots with a 40 m distance check, tenants can click the map to book, and admins manage surveys, negotiations, payments, chat, forum, and SMTP templates.",
      id: "Saya upgrade ke Laravel 13.48 (PHP 8.3) dan Vite 8 dengan Service class rapi, panel Admin dan Tenant terpisah yang bisa di-collapse, serta peta interaktif Tol Purbaleunyi (88,5 km). Tamu bisa simulasi titik iklan dengan cek jarak 40 m, tenant tinggal klik peta untuk pesan, dan admin kelola survei, negosiasi, pembayaran, chat, forum, sampai template email.",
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
      en: "Jumping 4 major Laravel versions (9 to 13) while moving from local MySQL to serverless Vercel + Neon Postgres (SSL, read-only disk, and custom Neon env names). I split business logic into 6 services, added 24 database indexes, routed Laravel cache to /tmp, and wired Postgres SSL fallbacks so local MySQL and cloud Neon both work smoothly.",
      id: "Loncat 4 versi mayor Laravel (9 ke 13) sambil pindah dari MySQL lokal ke serverless Vercel + Neon Postgres (SSL, disk read-only, dan nama env khusus Neon). Logika saya pecah jadi 6 service, tambah 24 indeks database, arahkan cache ke /tmp, dan siapkan fallback koneksi Postgres SSL supaya jalan mulus di lokal maupun cloud.",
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
  {
    slug: "sistem-keuangan-keluarga",
    code: "09",
    tabLabel: {
      en: "Family Finance",
      id: "Keuangan Keluarga",
    },
    category: {
      en: "Approval Workflow & Reporting · Livewire 3",
      id: "Approval Workflow & Pelaporan · Livewire 3",
    },
    experienceRef: {
      isWork: true,
      path: "/experience",
      label: {
        en: "Technical Interview · PT Niramas Utama",
        id: "Tes Teknis · PT Niramas Utama",
      },
    },
    title: {
      en: "Sistem Keuangan Keluarga — Role-Based Finance & Approval System",
      id: "Sistem Keuangan Keluarga — Manajemen Keuangan & Approval",
    },
    scopeBadge: {
      en: "Laravel 13 · Livewire 3 · 18 Tests",
      id: "Laravel 13 · Livewire 3 · 18 Tes",
    },
    liveUrl: "https://sistem-keuangan-keluarga-alpha.vercel.app/",
    disclaimer: {
      en: "Built as a Full Stack Developer technical interview project for PT Niramas Utama and deployed in Vercel demo mode (ephemeral SQLite sample data) — not an official corporate system.",
      id: "Dibuat sebagai proyek tes teknis Full Stack Developer untuk PT Niramas Utama dan dijalankan dalam mode demo di Vercel (data simulasi SQLite) — bukan sistem resmi perusahaan.",
    },
    problem: {
      en: "Managing family budgets across multiple members often gets messy when spending receipts are scattered, fund requests aren't approved in one place, and monthly summaries have to be calculated by hand in spreadsheets.",
      id: "Mengatur keuangan keluarga bareng beberapa anggota sering berantakan saat bukti belanja tercecer, pengajuan dana tidak tercatat rapi, dan rekap bulanan masih harus dihitung manual di Excel.",
    },
    built: {
      en: "Built a Laravel 13 + Livewire 3 web app with separate roles (Admin/Husband, Wife, Children) and a clean 11-service layer. Family members can log expenses with private receipt uploads and request funds; when Admin approves a request, it automatically creates an income entry and notifies the requester. Includes tabbed reports, multi-sheet Excel Pivot exports with live formulas, DomPDF modal previews, and role-based PDF user guides.",
      id: "Saya membuat web app Laravel 13 + Livewire 3 dengan peran terpisah (Admin/Suami, Istri, Anak) dan 11 kelas Service yang rapi. Anggota keluarga bisa catat pengeluaran beserta struk privat dan ajukan dana; begitu Admin menyetujui, sistem otomatis mencatat pemasukan dan mengirim notifikasi. Dilengkapi laporan bertab, export Excel Pivot multi-sheet berumus aktif, preview PDF di modal, serta panduan pengguna PDF per peran.",
    },
    flowHeading: {
      en: "Approval Workflow & Reporting Pipeline",
      id: "Alur Approval & Pelaporan",
    },
    flows: [
      {
        label: {
          en: "Safe Approval & Private Evidence Flow",
          id: "Alur Approval Aman & Struk Privat",
        },
        steps: {
          en: [
            "User Request / Expense",
            "Private Disk + Policy",
            "Admin Approve (lockForUpdate)",
            "Auto-Create Income",
            "Polymorphic Notification",
          ],
          id: [
            "Pengajuan / Pengeluaran",
            "Private Storage + Policy",
            "Approve Admin (lockForUpdate)",
            "Auto-Catat Pemasukan",
            "Notifikasi Polymorphic",
          ],
        },
      },
      {
        label: {
          en: "Reporting, Pivot Export & Serverless Demo",
          id: "Laporan, Export Pivot & Demo Vercel",
        },
        steps: {
          en: [
            "Composite DB Indexes",
            "Cached 12-Mo Chart",
            "Multi-Sheet Excel Pivot",
            "DomPDF Live Preview",
            "18 PHPUnit Tests",
          ],
          id: [
            "Composite Index DB",
            "Cache Grafik 12 Bulan",
            "Excel Pivot Multi-Sheet",
            "Preview Modal DomPDF",
            "18 Tes PHPUnit",
          ],
        },
      },
    ],
    extraSection: {
      label: { en: "Key Capabilities", id: "Fitur Utama" },
      items: {
        en: [
          "RBAC Policies (Admin, Wife, Children)",
          "Double-Approval Lock (DB::transaction + lockForUpdate)",
          "Private Receipt Storage + ExpensePolicy",
          "Multi-Sheet Excel Pivot (=SUM & Ratios)",
          "DomPDF Reports with In-App Modal Preview",
          "Interactive Role-Based User Guide + PDF",
        ],
        id: [
          "RBAC Policy (Admin, Istri, Anak)",
          "Anti Double-Approve (DB::transaction + lockForUpdate)",
          "Struk di Private Storage + ExpensePolicy",
          "Export Excel Pivot Multi-Sheet (=SUM & Rasio)",
          "Laporan DomPDF dengan Modal Preview",
          "User Guide Interaktif per Role + Download PDF",
        ],
      },
    },
    challenge: {
      en: "Two main challenges: preventing double-approval if an admin clicks approve twice quickly, and keeping uploaded receipt files private instead of publicly accessible by URL. I wrapped approvals in DB::transaction() with lockForUpdate() for strict idempotency, stored receipts on Laravel's private local disk behind ExpensePolicy, and covered the entire flow with 18 PHPUnit 12 feature tests.",
      id: "Dua tantangan utama: mencegah double-approval saat admin klik setuju dua kali bersamaan, dan menjaga file struk belanja tetap privat agar tidak bisa dibuka sembarang orang lewat URL. Saya bungkus proses approval dalam DB::transaction() + lockForUpdate(), simpan struk di private storage di balik ExpensePolicy, dan verifikasi seluruh alur lewat 18 tes PHPUnit 12.",
    },
    stack: {
      en: [
        "PHP 8.3 / Laravel 13",
        "Livewire 3",
        "Bootstrap 5 / DataTables 2",
        "Chart.js",
        "Maatwebsite Excel (Pivot)",
        "DomPDF",
        "MySQL / SQLite",
        "PHPUnit 12",
      ],
      id: [
        "PHP 8.3 / Laravel 13",
        "Livewire 3",
        "Bootstrap 5 / DataTables 2",
        "Chart.js",
        "Maatwebsite Excel (Pivot)",
        "DomPDF",
        "MySQL / SQLite",
        "PHPUnit 12",
      ],
    },
    metrics: [
      {
        value: { en: "18 Tests", id: "18 Tes" },
        label: {
          en: "PHPUnit 12 suite (locks, policies, pivot & PDF)",
          id: "Suite PHPUnit 12 (locking, policy, pivot & PDF)",
        },
      },
      {
        value: { en: "11 Services", id: "11 Service" },
        label: {
          en: "Clean service layer + PHP 8.3 Backed Enums",
          id: "Service layer terpisah + Backed Enum PHP 8.3",
        },
      },
      {
        value: { en: "Private", id: "Privat" },
        label: {
          en: "Policy-guarded receipt storage & UUID routes",
          id: "Penyimpanan struk ber-Policy & route UUID",
        },
      },
    ],
  },
  {
    slug: "smartpos-hybrid",
    code: "10",
    tabLabel: {
      en: "SmartPOS Hybrid",
      id: "SmartPOS Hybrid",
    },
    category: {
      en: "Hybrid Retail + PPOB Cashier & Accounting",
      id: "Kasir & Akuntansi Hybrid Retail + PPOB",
    },
    experienceRef: {
      isWork: true,
      path: "/experience",
      label: {
        en: "PT. Integrasindo Multi Kreasi",
        id: "PT. Integrasindo Multi Kreasi",
      },
    },
    title: {
      en: "SmartPOS Hybrid — Grocery Retail & PPOB Agency POS System",
      id: "SmartPOS Hybrid — Sistem Kasir Kelontong & Keagenan PPOB",
    },
    scopeBadge: {
      en: "Laravel 13 · Tailwind 4 · Live on Vercel",
      id: "Laravel 13 · Tailwind 4 · Live di Vercel",
    },
    liveUrl: "https://kelontong-wandi.vercel.app/",
    disclaimer: {
      en: "Developed under PT. Integrasindo Multi Kreasi. The live Vercel demo runs on sample store data (ephemeral SQLite fallback) for evaluation purposes.",
      id: "Dikembangkan di PT. Integrasindo Multi Kreasi. Demo live di Vercel menggunakan data toko simulasi (SQLite sementara) untuk keperluan uji coba.",
    },
    problem: {
      en: "Neighborhood grocery stores that also act as PPOB/bank transfer agents struggle with standard POS apps because customer transfer principals get mixed up with store revenue, making daily cash drawer and real profit calculations wrong.",
      id: "Toko kelontong yang merangkap agen PPOB/transfer bank sering kesulitan pakai kasir biasa karena uang pokok transfer pelanggan tercampur dengan omzet toko, sehingga hitungan uang laci dan laba bersih jadi meleset.",
    },
    built: {
      en: "Built a Laravel 13 + Tailwind 4 + Alpine.js hybrid POS that handles both physical retail goods and agency/PPOB services in one invoice. Each checkout atomically cuts product stock and vendor deposit balances, separates retail profit from agency admin fees in P&L reports, tracks 3 expense types (routine, restock, deposit top-up), and sends instant owner email alerts for low stock, low deposits, or large expenses.",
      id: "Saya membuat aplikasi kasir hybrid Laravel 13 + Tailwind 4 + Alpine.js yang memproses barang kelontong dan layanan agen/PPOB dalam satu struk. Tiap transaksi otomatis memotong stok barang dan saldo deposit vendor secara atomik, memisahkan laba retail dengan komisi admin jasa di laporan Laba Rugi, mencatat 3 jenis pengeluaran (rutin, restok, top-up deposit), serta mengirim alert email otomatis ke Owner saat stok minim, deposit kritis, atau pengeluaran besar.",
    },
    flowHeading: {
      en: "Hybrid Checkout & Store Cashflow Pipeline",
      id: "Alur Kasir Hybrid & Arus Kas Toko",
    },
    flows: [
      {
        label: {
          en: "Dual-Mode Retail + PPOB Checkout",
          id: "Transaksi Ganda Retail + PPOB",
        },
        steps: {
          en: [
            "Retail + Agency Cart",
            "DB Transaction",
            "Cut Stock & Vendor Deposit",
            "Threshold Email Alerts",
            "Printable Invoice",
          ],
          id: [
            "Keranjang Retail + PPOB",
            "DB Transaction",
            "Potong Stok & Deposit",
            "Alert Email Otomatis",
            "Struk Siap Cetak",
          ],
        },
      },
      {
        label: {
          en: "Hybrid Profit Formula",
          id: "Rumus Laba Bersih Hybrid",
        },
        steps: {
          en: [
            "Retail Gross Profit",
            "+ Agency Admin Fees",
            "- Routine Store Expenses",
            "= True Store Net Profit",
          ],
          id: [
            "Laba Kotor Retail",
            "+ Komisi Admin Jasa",
            "- Beban Rutin Toko",
            "= Laba Bersih Toko",
          ],
        },
      },
    ],
    extraSection: {
      label: { en: "Key Capabilities", id: "Fitur Utama" },
      items: {
        en: [
          "Single-Invoice Retail + PPOB Checkout",
          "Separate Retail Profit vs Agency Commission",
          "3-Type Expenses (Routine, Restock, Top-Up)",
          "Auto Email Alerts (Stock, Deposit ≤500k, Exp ≥1M)",
          "Editable DB Mail Templates + Role RBAC",
          "Serverless Vercel PHP + Auto-Seed SQLite",
        ],
        id: [
          "Kasir 1 Struk untuk Retail + PPOB",
          "Pisah Laba Retail vs Komisi Admin Agen",
          "3 Jenis Pengeluaran (Rutin, Restok, Top-Up)",
          "Alert Email Otomatis (Stok, Deposit ≤500rb, Beban ≥1jt)",
          "Template Email Dinamis + RBAC 3 Peran",
          "Serverless Vercel PHP + Auto-Seed SQLite",
        ],
      },
    },
    challenge: {
      en: "Keeping store cash drawer totals, physical stock mutations, and third-party vendor deposits strictly accurate across mixed transactions, while also making the app deploy cleanly as a zero-config Vercel preview. Solved by wrapping checkout and restock updates in atomic DB transactions with separate retail/agency item tables, plus a Vercel entrypoint that auto-migrates and seeds /tmp/database.sqlite whenever no cloud DB is attached.",
      id: "Menjaga saldo uang laci kasir, mutasi stok fisik, dan saldo deposit vendor tetap sinkron di transaksi campuran, sekaligus memastikan demo jalan mulus di Vercel tanpa ribet setup. Saya bungkus proses kasir dan restok dalam DB transaction atomik dengan tabel item retail/agen terpisah, plus entrypoint Vercel yang otomatis migrasi dan mengisi /tmp/database.sqlite jika belum ada DB cloud.",
    },
    stack: {
      en: [
        "PHP 8.3 / Laravel 13",
        "Tailwind CSS 4 / Vite 8",
        "Alpine.js",
        "Yajra DataTables v13",
        "MySQL / SQLite",
        "Dynamic SMTP Templates",
        "Vercel PHP",
      ],
      id: [
        "PHP 8.3 / Laravel 13",
        "Tailwind CSS 4 / Vite 8",
        "Alpine.js",
        "Yajra DataTables v13",
        "MySQL / SQLite",
        "Template Email Dinamis",
        "Vercel PHP",
      ],
    },
    metrics: [
      {
        value: { en: "2-in-1", id: "2-in-1" },
        label: {
          en: "Retail goods + PPOB agency in a single invoice",
          id: "Barang kelontong + jasa PPOB dalam 1 struk",
        },
      },
      {
        value: { en: "3 Alerts", id: "3 Alert" },
        label: {
          en: "Auto owner emails (low stock, deposit, expense)",
          id: "Email otomatis owner (stok, deposit, beban besar)",
        },
      },
      {
        value: { en: "3 Roles", id: "3 Peran" },
        label: {
          en: "Owner, Admin & Cashier role-based access",
          id: "Hak akses terpisah Owner, Admin & Kasir",
        },
      },
    ],
  },
  {
    slug: "merch-studio",
    code: "11",
    tabLabel: { en: "MerchStudio 3D", id: "MerchStudio 3D" },
    category: {
      en: "2D/3D Web Graphics & Client-Side Studio",
      id: "Editor Grafis 2D/3D & Studio Berbasis Browser",
    },
    experienceRef: {
      isWork: false,
      label: { en: "Personal Project", id: "Proyek Mandiri" },
    },
    title: {
      en: "MerchStudio — Client-Side 2D/3D Apparel Design & Print QA Simulator",
      id: "MerchStudio — Simulator Desain Apparel 2D/3D & Cek Kualitas Cetak",
    },
    scopeBadge: {
      en: "React 19 · Fabric.js v7 · Three.js · Zero Backend",
      id: "React 19 · Fabric.js v7 · Three.js · Tanpa Backend",
    },
    liveUrl: "https://merch-studio-one.vercel.app/",
    disclaimer: {
      en: "Independent portfolio project deployed on Vercel. Runs 100% client-side using browser Canvas, WebGL, localStorage, and IndexedDB with no external backend.",
      id: "Proyek portofolio mandiri yang di-deploy di Vercel. Berjalan 100% di sisi browser menggunakan Canvas, WebGL, localStorage, dan IndexedDB tanpa server backend.",
    },
    problem: {
      en: "Most online t-shirt customizers either depend on paid backend APIs just to remove image backgrounds and save drafts, or show flat 2D mockups without warning users when low-resolution artwork or low-contrast ink colors will turn out blurry on real fabric.",
      id: "Kebanyakan aplikasi desain baju online butuh server backend berbayar hanya untuk hapus background gambar dan simpan draf, atau cuma menampilkan gambar 2D datar tanpa memberi tahu kalau resolusi gambar pecah atau warna tinta terlalu mirip dengan warna kain.",
    },
    built: {
      en: "Built a pure browser apparel studio with React 19, Fabric.js v7, Three.js (React Three Fiber), and Zustand. Users can design across 6 garments (front & back), customize print zones, curve text across 18 fonts, knock out solid image backgrounds in 1 click, preview artwork on studio model photos or hollow 360° 3D meshes (with .webm video recording), check live DPI and WCAG ink contrast, and export 2x mockups, 3x DTG transparent PNGs, or vector SVGs.",
      id: "Saya membangun studio desain apparel murni di browser memakai React 19, Fabric.js v7, Three.js (React Three Fiber), dan Zustand. Pengguna bisa mendesain di 6 jenis produk (depan & belakang), mengatur ukuran zona cetak, membuat teks melengkung dengan 18 font, menghapus background gambar dalam 1 klik, melihat hasil di foto model maupun objek 3D 360° berongga (lengkap dengan rekam video .webm), mengecek skor DPI serta kontras warna tinta, lalu mengekspor mockup 2x, PNG transparan 3x siap cetak DTG, atau Vector SVG.",
    },
    flowHeading: {
      en: "2D Stage, Hybrid Browser Storage & 3D Export Pipeline",
      id: "Alur Kanvas 2D, Penyimpanan Browser & Pipeline 3D",
    },
    flows: [
      {
        label: {
          en: "Canvas, QA & Hybrid Persistence",
          id: "Kanvas, Cek Cetak & Penyimpanan Lokal",
        },
        steps: {
          en: [
            "Fabric.js Multi-Zone Stage",
            "1-Click BFS BG Removal & DPI/WCAG QA",
            "Zustand JSON (localStorage)",
            "WebP Blobs + Auto GC (IndexedDB)",
          ],
          id: [
            "Kanvas Multi-Zona Fabric.js",
            "Hapus BG 1 Klik & Cek DPI/Kontras",
            "JSON Ringan (localStorage)",
            "Blob WebP + Auto GC (IndexedDB)",
          ],
        },
      },
      {
        label: {
          en: "3D Inflation & Production Output",
          id: "Pembentukan Mesh 3D & Ekspor Produksi",
        },
        steps: {
          en: [
            "2D SVG Silhouette Mask",
            "Hollow 3D Garment Mesh + Bump Weave",
            "On-Model Try-On / 360° .webm Capture",
            "2x Mockup, 3x DTG PNG & Vector SVG",
          ],
          id: [
            "Masking Siluet SVG 2D",
            "Mesh 3D Baju Berongga + Tekstur Kain",
            "Try-On Model / Rekam Video 360° .webm",
            "Mockup 2x, PNG Cetak 3x & Vector SVG",
          ],
        },
      },
    ],
    extraSection: {
      label: { en: "Key Capabilities", id: "Fitur Utama" },
      items: {
        en: [
          "6 Garments (Tee, Long Sleeve, Hoodie, Crewneck, Tank, Tote) + 14 Dyes",
          "Preset & Custom Draggable Print Zones with Per-Zone Clipping",
          "18 Google Fonts, Curved Arch Text (-100° to +100°) & Vector Stickers",
          "Client-Side Border-Seeded BFS Background Removal with Edge Feathering",
          "Live Physical Print DPI & WCAG 2.1 Ink-to-Fabric Contrast Warnings",
          "On-Model Front/Back Lookbook Try-On + Hollow 360° 3D Mesh & .webm Export",
          "40-Step Per-Side Undo/Redo + Multi-Project Gallery with IndexedDB GC",
          "2x Studio Mockup PNG, 3x High-DPI DTG PNG & Embedded-Font Vector SVG",
        ],
        id: [
          "6 Produk (Kaos, Lengan Panjang, Hoodie, Crewneck, Tank, Tote) + 14 Warna",
          "Zona Cetak Preset & Custom yang Bisa Digeser/Diubah Ukurannya",
          "18 Google Fonts, Teks Melengkung (-100° s/d +100°) & Stiker Vektor",
          "Hapus Background Otomatis di Browser (BFS Flood-Fill) Tanpa Merusak Isi Logo",
          "Peringatan Real-Time Resolusi Cetak (DPI) & Kontras Tinta terhadap Kain",
          "Try-On Foto Model Depan/Belakang + Preview 3D 360° Berongga & Rekam .webm",
          "Undo/Redo 40 Langkah per Sisi + Galeri Multi-Proyek dengan Pembersih IndexedDB",
          "Ekspor Mockup Studio 2x, PNG Transparan 3x (DTG) & Vector SVG siap Sablon",
        ],
      },
    },
    challenge: {
      en: "Storing high-res uploaded artwork directly in localStorage quickly hits the browser's 5 MB quota, while naively extruding 2D garment SVGs into 3D pinches collar, cuff, and hem holes flat shut. I split persistence so lightweight Fabric JSON stays in localStorage while >2 MB images compress to WebP blobs in IndexedDB (with automatic orphan garbage collection on project delete), and wrote a custom silhouette mask inflator that preserves open 3D collar, sleeve, hem, and tote-bag openings.",
      id: "Menyimpan gambar resolusi tinggi langsung di localStorage cepat menabrak batas kuota 5 MB browser, sedangkan mengubah siluet SVG baju 2D ke 3D secara polos membuat lubang kerah, lengan, dan bawah baju tertutup rapat. Solusinya, saya pisahkan JSON kanvas yang ringan di localStorage dan menyimpan file gambar sebagai Blob WebP terkompresi di IndexedDB (lengkap dengan pembersih otomatis aset tak terpakai saat proyek dihapus), serta menulis pembentuk mesh 3D khusus yang menjaga lubang kerah, lengan, bawah baju, dan mulut tote bag tetap terbuka alami.",
    },
    stack: {
      en: [
        "React 19 & TypeScript",
        "Vite 8 (Rolldown Code-Split)",
        "Fabric.js v7 (2D Canvas)",
        "Three.js & React Three Fiber",
        "Zustand (40-Step Undo/Redo)",
        "IndexedDB (idb-keyval + GC)",
        "Tailwind CSS v4",
        "Vitest (9 Unit Tests)",
      ],
      id: [
        "React 19 & TypeScript",
        "Vite 8 (Rolldown Code-Split)",
        "Fabric.js v7 (Kanvas 2D)",
        "Three.js & React Three Fiber",
        "Zustand (Undo/Redo 40 Langkah)",
        "IndexedDB (idb-keyval + GC)",
        "Tailwind CSS v4",
        "Vitest (9 Unit Tests)",
      ],
    },
    metrics: [
      {
        value: { en: "6 Garments", id: "6 Produk" },
        label: {
          en: "Front/Back 2D, On-Model lookbook & 360° 3D",
          id: "Editor 2D Depan/Belakang, Try-On Model & 3D 360°",
        },
      },
      {
        value: { en: "3 Exports", id: "3 Ekspor" },
        label: {
          en: "2x Mockup PNG, 3x DTG PNG & Vector SVG",
          id: "Mockup 2x, PNG Cetak DTG 3x & Vector SVG",
        },
      },
      {
        value: { en: "0 Backend", id: "0 Backend" },
        label: {
          en: "100% browser Canvas, WebGL & IndexedDB GC",
          id: "100% berjalan di browser dengan IndexedDB GC",
        },
      },
    ],
  },
]
