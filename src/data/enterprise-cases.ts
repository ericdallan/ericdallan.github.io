import type { CaseStudy } from "@/types/portfolio"

export const ENTERPRISE_CASES: CaseStudy[] = [
  {
    slug: "logistics",
    code: "E1",
    tabLabel: { en: "Logistics & CAR", id: "Logistik & CAR" },
    category: {
      en: "Enterprise Geospatial & Compliance Platform",
      id: "Analitik Geospasial & Workflow CAR",
    },
    title: {
      en: "Logistics Anomaly Analytics & CAR Compliance Portal",
      id: "Portal Analitik Anomali Logistik & Workflow CAR",
    },
    scopeBadge: {
      en: "Collab w/ Data Engineers",
      id: "Kolaborasi bareng Data Engineer",
    },
    isInternal: true,
    problem: {
      en: "Field delivery telemetry and GPS pipelines generated high-volume anomaly data across multiple operational categories, but warehouse/branch reviews, driver clarifications, Corrective Action Requests (CAR), and multi-tier management approvals were fragmented and difficult to audit end-to-end.",
      id: "Pipeline data pengiriman dan GPS menghasilkan data anomali dalam jumlah besar tiap harinya. Tapi proses review di gudang dan cabang, klarifikasi driver, pembuatan CAR (Corrective Action Request), sampai approval manajemen masih terpisah-pisah dan susah diaudit dari awal sampai akhir.",
    },
    built: {
      en: "Collaborating with Data Engineers who maintained the telemetry ETL pipeline, I built an enterprise Laravel 13 web portal that ingests processed delivery and anomaly batches via a 5-minute automated visibility gate, visualizes 7 anomaly categories and Haversine-calculated frequent-visit hotspots on interactive Leaflet.js maps, and orchestrates the full compliance lifecycle — from operational review and issue escalation to CAR generation, 3-tier sequential approvals, auditor verification with automatic revision loops, and 16 database-driven email templates.",
      id: "Bareng tim Data Engineer yang menangani pipeline ETL telemetri, saya membangun portal web Laravel 13 untuk menampilkan data pengiriman dan anomali secara otomatis tiap 5 menit, memvisualisasikan 7 jenis anomali dan titik kunjungan rutin (pakai rumus Haversine) di peta interaktif Leaflet.js, lalu menghubungkannya ke alur review, eskalasi isu, pembuatan CAR, approval 3 tingkat, verifikasi auditor (termasuk revisi otomatis kalau ditolak), plus 16 template email dinamis dari database.",
    },
    flowHeading: { en: "Architecture Flow", id: "Alur Sistem" },
    flows: [
      {
        label: { en: "Data & Analytics Pipeline", id: "Pipeline Data & Analitik" },
        steps: {
          en: [
            "Data Eng ETL Pipeline",
            "5-Min Visibility Gate",
            "7-Type Anomaly & Leaflet Maps",
            "Warehouse & Branch Review",
          ],
          id: [
            "Pipeline ETL (Data Eng)",
            "Sync Visibilitas (5 Menit)",
            "7 Tipe Anomali & Peta Leaflet",
            "Review Gudang & Cabang",
          ],
        },
      },
      {
        label: { en: "Compliance & CAR Lifecycle", id: "Siklus Eskalasi & CAR" },
        steps: {
          en: [
            "Escalated Issue",
            "CAR Draft & Auto-Submit",
            "3-Tier Approval Chain",
            "Auditor Verify / Revision Loop",
          ],
          id: [
            "Eskalasi Isu",
            "Draft CAR & Auto-Submit",
            "Approval 3 Tingkat",
            "Audit & Revisi Otomatis",
          ],
        },
      },
    ],
    extraSection: {
      label: { en: "Key Capabilities", id: "Fitur Utama" },
      items: {
        en: [
          "7 Anomaly Evaluation Modules",
          "Leaflet.js & Haversine Analytics",
          "3-Tier CAR Approval Workflow",
          "Working-Day SLA + Holiday Sync",
          "16 DB-Driven Mail Templates",
          "Dual Observer + Cron Alerts",
          "Streaming OpenSpout Exports",
          "Multi-Axis RBAC & 3-Step Email OTP",
        ],
        id: [
          "7 Modul Deteksi Anomali",
          "Peta Leaflet.js & Haversine",
          "Approval CAR 3 Tingkat",
          "SLA Hari Kerja + Sync Hari Libur",
          "16 Template Email dari DB",
          "Alert Disconnect (Observer + Cron)",
          "Streaming Export OpenSpout",
          "RBAC Multi-Level & Email OTP 3 Tahap",
        ],
      },
    },
    challenge: {
      en: "Preventing memory bottlenecks during 9-sheet anomaly exports and bulk outlet imports while reliably catching device disconnect events written via both Eloquent and direct ETL SQL batches. Solved with OpenSpout streaming exports and queued async imports, a dual real-time Eloquent Observer + 5-minute scheduler sweep for disconnect alerts, cached KPI aggregations, and an audited CAR state machine that spawns revision child records when audits require rework.",
      id: "Tantangannya ada dua: mencegah kehabisan memori saat export laporan anomali 9-sheet dan import data outlet massal, sekaligus memastikan alert perangkat disconnect tetap ketangkap baik lewat Eloquent maupun insert SQL langsung dari ETL. Solusinya pakai OpenSpout streaming + queue job untuk export/import, deteksi ganda lewat Eloquent Observer + cron job tiap 5 menit, caching KPI, dan state machine CAR yang otomatis bikin revisi baru kalau hasil audit perlu perbaikan.",
    },
    stack: {
      en: [
        "PHP 8.3 / Laravel 13",
        "MySQL",
        "Tailwind CSS 4",
        "Leaflet.js",
        "OpenSpout",
        "DomPDF",
        "Queue / Scheduler",
        "Multi-Axis RBAC",
        "Email OTP",
      ],
      id: [
        "PHP 8.3 / Laravel 13",
        "MySQL",
        "Tailwind CSS 4",
        "Leaflet.js",
        "OpenSpout",
        "DomPDF",
        "Queue / Scheduler",
        "RBAC Multi-Level",
        "Email OTP",
      ],
    },
    metrics: [
      {
        value: { en: "7", id: "7" },
        label: {
          en: "Anomaly evaluation modules + Haversine maps",
          id: "Modul evaluasi anomali + peta Haversine",
        },
      },
      {
        value: { en: "3-Tier", id: "3 Tingkat" },
        label: {
          en: "Sequential CAR approval + Auditor revision loop",
          id: "Alur approval CAR berjenjang + loop revisi",
        },
      },
      {
        value: { en: "16", id: "16" },
        label: {
          en: "DB-driven email templates with audit logs",
          id: "Template email dinamis dari DB + audit log",
        },
      },
    ],
  },
  {
    slug: "timeline",
    code: "E2",
    tabLabel: { en: "Project Timeline", id: "Project Timeline" },
    category: {
      en: "Module Enhancement · Internal Developer Reporting",
      id: "Pengembangan Modul · Laporan Developer",
    },
    title: {
      en: "Project Timeline Live Grid & Gantt-Chart Export Engine",
      id: "Live Grid Project Timeline & Export Gantt-Chart",
    },
    scopeBadge: {
      en: "Focused Module Enhancement",
      id: "Peningkatan Modul",
    },
    isInternal: true,
    problem: {
      en: "An existing internal developer reporting system tracked top-level SLA dates per issue, but teams lacked a way to break issues down into granular sub-tasks (Internal Completion, User Confirmation, Deploy Live), track post-meeting deadline shifts, manage group priorities, or generate weekly management Gantt schedules without manual Excel formatting.",
      id: "Sistem pelaporan developer internal yang sudah ada baru mencatat tanggal SLA secara global per isu. Tim belum bisa memecah isu jadi sub-task detail (Penyelesaian Internal, Konfirmasi User, Deploy Live), melacak perubahan target setelah meeting, mengatur prioritas per grup, atau bikin jadwal Gantt mingguan tanpa repot format Excel manual.",
    },
    built: {
      en: "Engineered the Project Timeline module enhancement inside the Laravel 12 reporting application: an Excel-like live spreadsheet editor (Tabulator 5.5) with 400ms debounced inline auto-save, multi-date meeting pickers (Flatpickr), multi-PIC assignment, right-click sub-task insertion, a bi-directional Report ↔ Timeline sync service with field diff preview, and a dynamic weekly Gantt-chart Excel exporter.",
      id: "Saya mengembangkan modul Project Timeline di atas aplikasi pelaporan Laravel 12 yang sudah jalan: editor live grid mirip Excel pakai Tabulator 5.5 dengan auto-save otomatis (debounce 400ms), input multi-tanggal meeting (Flatpickr), assign multi-PIC, klik kanan untuk tambah sub-task, fitur sync dua arah antara Report ↔ Timeline lengkap dengan preview perubahan, serta export Gantt-chart mingguan otomatis ke Excel.",
    },
    flowHeading: { en: "Architecture Flow", id: "Alur Sistem" },
    flows: [
      {
        label: { en: "Bi-Directional Sync", id: "Sync Dua Arah" },
        steps: {
          en: [
            "Issue Reports",
            "Diff Preview & Pull Sync",
            "3-Row Sub-Task Drafts",
            "Tabulator Grid (400ms Save)",
            "Group Propagation & Push",
          ],
          id: [
            "Data Report Isu",
            "Preview Diff & Tarik Data",
            "Draft 3 Sub-Task",
            "Grid Tabulator (400ms)",
            "Update Grup & Sync Balik",
          ],
        },
      },
      {
        label: { en: "Gantt Excel Pipeline", id: "Pipeline Export Gantt" },
        steps: {
          en: [
            "Scoped Timeline Filter",
            "Dynamic Month & W1–W4 Grid",
            "500-Row Chunks + XfIndex Cache",
            "Gantt .xlsx (T/R + =TODAY())",
          ],
          id: [
            "Filter Data Timeline",
            "Kolom Bulan & W1–W4 Otomatis",
            "Chunk 500 Baris + Cache Style",
            "Excel Gantt (T/R + =TODAY())",
          ],
        },
      },
    ],
    challenge: {
      en: "Keeping bi-directional synchronization safe from infinite push-back loops or accidental edits to completed reports, while generating styled weekly Gantt workbooks without PHP memory spikes. Solved with a two-step preview/apply Query Builder pull sync, completion-status locking, sibling sub-task field propagation, and 500-ID chunked PhpSpreadsheet exports with cached cell-style XfIndex references and live =TODAY() remaining-day formulas.",
      id: "Menjaga sync dua arah supaya nggak kena infinite loop atau nggak sengaja mengubah report yang sudah selesai, sambil tetap bisa generate file Excel Gantt dengan banyak styling tanpa bikin memori PHP jebol. Diselesaikan lewat mekanisme preview-dulu-baru-apply pakai Query Builder, lock otomatis kalau status sudah Selesai, propagasi perubahan ke sub-task satu grup, dan export PhpSpreadsheet per 500 data dengan cache style XfIndex plus rumus aktif =TODAY().",
    },
    stack: {
      en: [
        "PHP 8.2 / Laravel 12",
        "MySQL",
        "Tabulator 5.5",
        "PhpSpreadsheet",
        "Maatwebsite Excel",
        "Flatpickr",
        "Service Layer",
      ],
      id: [
        "PHP 8.2 / Laravel 12",
        "MySQL",
        "Tabulator 5.5",
        "PhpSpreadsheet",
        "Maatwebsite Excel",
        "Flatpickr",
        "Service Layer",
      ],
    },
    metrics: [
      {
        value: { en: "2-Way", id: "2 Arah" },
        label: {
          en: "Report ↔ Timeline sync with diff preview",
          id: "Sync Report ↔ Timeline dengan preview diff",
        },
      },
      {
        value: { en: "500-row", id: "500 baris" },
        label: {
          en: "Chunked Gantt Excel export + live formulas",
          id: "Export Excel Gantt bertahap + rumus aktif",
        },
      },
      {
        value: { en: "400ms", id: "400ms" },
        label: {
          en: "Debounced inline auto-save grid UX",
          id: "Edit grid ala Excel dengan auto-save",
        },
      },
    ],
  },
  {
    slug: "sap-naming",
    code: "E3",
    tabLabel: { en: "SAP Naming", id: "Penamaan SAP" },
    category: {
      en: "ERP Master Data Governance & Standardization",
      id: "Standardisasi Master Data ERP",
    },
    title: {
      en: "SAP Material Naming Generator & Multi-Plant Governance Portal",
      id: "Generator Penamaan Material SAP & Pengelolaan Multi-Plant",
    },
    scopeBadge: {
      en: "End-to-End Full-Stack System",
      id: "Full-Stack End-to-End",
    },
    isInternal: true,
    problem: {
      en: "SAP MM03 material descriptions across plants and departments lacked a unified naming standard — causing inconsistent terminology, duplicate entries, descriptions exceeding SAP's strict 40-character short-text limit, and slow manual cleanup in spreadsheets.",
      id: "Deskripsi material SAP MM03 di tiap plant dan departemen belum punya standar penamaan yang seragam. Akibatnya istilah sering beda-beda, muncul duplikasi data, panjang nama melebihi batas maksimal 40 karakter di SAP, dan perapihan data di spreadsheet makan banyak waktu.",
    },
    built: {
      en: "Built a Laravel 13 enterprise governance platform that standardizes SAP material descriptions across 5 structured naming groups with live 40-character validation, uppercase & dimension normalization (e.g., 250Gx12), and reference-based auto-extraction from historical master data. Features multi-plant record grouping with per-plant edit modals, department-scoped PIC access control, completion KPI dashboards with drill-down analytics, two-phase OpenSpout streaming bulk Excel import/export, and full activity & mail audit trails.",
      id: "Saya membangun portal Laravel 13 untuk menstandardisasi nama material SAP ke dalam 5 grup penamaan terstruktur, lengkap dengan validasi real-time batas 40 karakter, auto-kapital & format ukuran (misalnya 250Gx12), serta auto-extract dari data master historis. Dilengkapi grouping data multi-plant dengan modal edit per plant, pembatasan akses PIC per departemen, dashboard KPI kelengkapan yang bisa di-drill-down, import/export Excel streaming pakai OpenSpout, dan audit log lengkap.",
    },
    flowHeading: { en: "Architecture Flow", id: "Alur Sistem" },
    flows: [
      {
        label: { en: "Authoring & Normalization", id: "Penyusunan & Normalisasi" },
        steps: {
          en: [
            "Reference Lookup & Auto-Extract",
            "Dynamic Naming Group Form",
            "Normalize & 40-Char Guard",
            "Multi-Plant Tx Save",
            "KPI Dashboard & Audit Log",
          ],
          id: [
            "Cari Referensi & Auto-Extract",
            "Form Grup Penamaan",
            "Normalisasi & Cek 40 Karakter",
            "Simpan Multi-Plant",
            "Dashboard KPI & Audit Log",
          ],
        },
      },
      {
        label: { en: "Bulk Excel Streaming", id: "Streaming Excel Massal" },
        steps: {
          en: [
            "Multi-Sheet Template (.xlsx)",
            "Phase 1: Master Upsert (500/batch)",
            "Phase 2: Prefix Match & Upsert (300/batch)",
            "Multi-Sheet Streamed Export",
          ],
          id: [
            "Template Multi-Sheet (.xlsx)",
            "Tahap 1: Upsert Master (500/batch)",
            "Tahap 2: Match & Upsert Prefix (300/batch)",
            "Export Multi-Sheet Streaming",
          ],
        },
      },
    ],
    extraSection: {
      label: { en: "Key Capabilities", id: "Fitur Utama" },
      items: {
        en: [
          "5 Structured Naming Groups",
          "Strict 40-Char SAP MM03 Guard",
          "Historical Reference Auto-Extract",
          "Multi-Plant Composite Grouping",
          "Department-Scoped PIC RBAC",
          "2-Phase Streaming Excel Import",
          "Multi-Sheet OpenSpout Export",
          "KPI Drill-Down & Audit Trails",
        ],
        id: [
          "5 Grup Penamaan Terstruktur",
          "Validasi Ketat 40 Karakter SAP",
          "Auto-Extract Data Historis",
          "Grouping Data Multi-Plant",
          "Akses PIC per Departemen",
          "Import Excel Streaming 2 Tahap",
          "Export Multi-Sheet OpenSpout",
          "Dashboard Drill-Down & Audit Log",
        ],
      },
    },
    challenge: {
      en: "Supporting identical SAP material codes across multiple plants (plus nullable codes for newly requested materials) while keeping bulk multi-sheet Excel imports fast, formula-aware, and memory-safe. Solved with a composite unique constraint across material code and plant, SQL grouping with plant-selection modals, a two-phase OpenSpout importer that resolves cross-sheet references in 500/300-row upsert batches, and atomic cleanup of unused group attributes whenever a material's category changes.",
      id: "Menangani kode material SAP yang sama di banyak plant (plus kode kosong untuk material baru yang belum dapat nomor SAP), sambil menjaga import Excel multi-sheet tetap cepat, bisa baca referensi formula, dan aman di memori. Diatasi dengan composite unique key (kode material + plant), grouping SQL dengan modal pilih plant, importer OpenSpout 2 tahap per 500/300 baris, serta pembersihan otomatis kolom grup lama kalau tipe material diubah.",
    },
    stack: {
      en: [
        "PHP 8.3 / Laravel 13",
        "MySQL",
        "Tailwind CSS 4",
        "Yajra DataTables",
        "OpenSpout",
        "Select2 / jQuery",
        "Service Layer",
        "Dept-Scoped RBAC",
        "Email OTP",
      ],
      id: [
        "PHP 8.3 / Laravel 13",
        "MySQL",
        "Tailwind CSS 4",
        "Yajra DataTables",
        "OpenSpout",
        "Select2 / jQuery",
        "Service Layer",
        "RBAC per Departemen",
        "Email OTP",
      ],
    },
    metrics: [
      {
        value: { en: "40-char", id: "40 kar" },
        label: {
          en: "Strict SAP MM03 description length & format guard",
          id: "Validasi ketat batas 40 karakter & format SAP MM03",
        },
      },
      {
        value: { en: "5", id: "5" },
        label: {
          en: "Structured naming groups with dept PIC scoping",
          id: "Grup penamaan terstruktur dgn akses PIC departemen",
        },
      },
      {
        value: { en: "500/300", id: "500/300" },
        label: {
          en: "Batch upsert streaming Excel import & export",
          id: "Batch upsert import Excel streaming + export",
        },
      },
    ],
  },
  {
    slug: "sop-audit",
    code: "E4",
    tabLabel: { en: "SOP & Audit", id: "SOP & Audit" },
    category: {
      en: "Document Governance, Security & Internal Audit",
      id: "Tata Kelola SOP, Keamanan & Audit Internal",
    },
    title: {
      en: "Multi-Entity SOP Governance & Internal Audit Platform",
      id: "Portal SOP Multi-Entitas & Manajemen Audit Internal",
    },
    scopeBadge: {
      en: "End-to-End Full-Stack System",
      id: "Full-Stack End-to-End",
    },
    isInternal: true,
    problem: {
      en: "Standard Operating Procedures, revision approvals, and confidential Internal Audit records (CARs, Audit Reports, Risk Matrices) were spread across 3 group entities without centralized version history, fine-grained view/download access control, or protection against direct PDF link sharing and stale audit-access approvals.",
      id: "Dokumen SOP, approval revisi, dan data rahasia Audit Internal (CAR, Laporan Audit, Risk Matrix) tersebar di 3 entitas perusahaan tanpa riwayat versi terpusat, izin lihat/download yang ketat, maupun proteksi dari penyebaran link PDF langsung dan izin akses audit yang sudah kedaluwarsa.",
    },
    built: {
      en: "Built a Laravel 13 multi-entity governance platform across 30 relational domain tables combining two integrated suites: (1) an SOP lifecycle system with proposal triage, multi-stage revision & Manager approvals, immutable version history, bulk PDF auto-matching (by document number & title similarity), and watermarked signed-URL iframe PDF previews; and (2) an Internal Audit suite featuring Data-Version Access Control (DVAC), versioned CAR workflows with batch Excel preview imports, auto-filled Audit Reports, a 4×4 Residual Risk Matrix, 18 DB-driven email templates, and first-login password enforcement.",
      id: "Saya membangun platform tata kelola multi-entitas berbasis Laravel 13 (30 tabel domain) yang menyatukan dua modul besar: (1) manajemen siklus SOP lengkap dari pengajuan baru, workflow revisi & approval Manager, riwayat versi permanen, bulk upload PDF dengan auto-matching (nomor dokumen & kemiripan judul), sampai preview PDF ber-watermark via signed URL; dan (2) modul Audit Internal dengan Data-Version Access Control (DVAC), manajemen CAR berversi + batch import Excel dengan preview, Laporan Audit yang auto-fill dari CAR selesai, Risk Matrix 4×4, 18 template email dari DB, serta wajib ganti password saat login pertama.",
    },
    flowHeading: { en: "Architecture Flow", id: "Alur Sistem" },
    flows: [
      {
        label: { en: "SOP Governance & Secure Preview", id: "Tata Kelola SOP & Preview Aman" },
        steps: {
          en: [
            "SOP Proposal / Revision",
            "Draft & User Check Loop",
            "Manager Approval",
            "Immutable Version History",
            "Watermarked Signed PDF",
          ],
          id: [
            "Pengajuan / Revisi SOP",
            "Draft & Cek User",
            "Approval Manager",
            "Riwayat Versi Permanen",
            "Preview PDF Watermark",
          ],
        },
      },
      {
        label: { en: "Internal Audit & DVAC Security", id: "Audit Internal & Keamanan DVAC" },
        steps: {
          en: [
            "DVAC Timestamp Guard",
            "4×4 Residual Risk Matrix",
            "Versioned CAR & Batch Import",
            "Auto-Filled Audit Report (.xlsx)",
          ],
          id: [
            "DVAC Timestamp Guard",
            "Risk Matrix 4×4 (Residual)",
            "CAR Berversi & Batch Import",
            "Laporan Audit Auto-Fill (.xlsx)",
          ],
        },
      },
    ],
    extraSection: {
      label: { en: "Key Capabilities", id: "Fitur Utama" },
      items: {
        en: [
          "3-Entity & Dept SOP Scoping",
          "Watermarked Signed PDF Preview",
          "DVAC (Data-Version Access Control)",
          "Multi-Stage Revision & Versioning",
          "Bulk PDF Smart Filename Matching",
          "CAR Revision Chains & Batch Import",
          "4×4 Generated Residual Risk Matrix",
          "18 DB-Driven Mail Templates",
        ],
        id: [
          "Scoping SOP 3 Entitas & Dept",
          "Preview PDF Watermark (Signed URL)",
          "DVAC (Data-Version Access Control)",
          "Workflow Revisi & Versi SOP",
          "Bulk Upload PDF Auto-Matching",
          "CAR Berversi & Batch Import",
          "Risk Matrix 4×4 (Skor Otomatis)",
          "18 Template Email dari DB",
        ],
      },
    },
    challenge: {
      en: "Preventing unauthorized redistribution of sensitive SOP PDFs while ensuring non-auditor access to Internal Audit records automatically expires whenever new findings or CARs are modified. Solved PDF security with 10-minute user-bound cryptographic signed URLs validated against same-origin iframe fetch headers and strict CSP frame-ancestors; solved audit governance with a custom DVAC middleware comparing each user's approved watermark timestamp against the latest CAR and Audit Report updates, forcing re-approval on any data change.",
      id: "Mencegah penyebaran ilegal file PDF SOP yang sensitif sekaligus memastikan akses non-auditor ke data Audit Internal otomatis kedaluwarsa tiap kali ada temuan atau CAR baru yang diubah. Untuk PDF, saya pakai signed URL terikat user berdurasi 10 menit dengan validasi header same-origin iframe dan CSP frame-ancestors; sementara akses audit dikunci lewat middleware DVAC kustom yang membandingkan timestamp approval user dengan update terbaru CAR & Laporan Audit, jadi user wajib request ulang setiap ada perubahan data.",
    },
    stack: {
      en: [
        "PHP 8.3 / Laravel 13",
        "MySQL",
        "Tailwind CSS 4",
        "Yajra DataTables",
        "OpenSpout",
        "PhpSpreadsheet",
        "Signed URLs & CSP",
        "DVAC Middleware",
        "18 Mail Templates",
      ],
      id: [
        "PHP 8.3 / Laravel 13",
        "MySQL",
        "Tailwind CSS 4",
        "Yajra DataTables",
        "OpenSpout",
        "PhpSpreadsheet",
        "Signed URLs & CSP",
        "DVAC Middleware",
        "18 Mail Templates",
      ],
    },
    metrics: [
      {
        value: { en: "3", id: "3" },
        label: {
          en: "Group entities governed with dept & SOP permissions",
          id: "Entitas perusahaan dikelola dgn izin per dept & SOP",
        },
      },
      {
        value: { en: "DVAC", id: "DVAC" },
        label: {
          en: "Auto-invalidates audit access on any CAR/report edit",
          id: "Akses audit otomatis terkunci ulang saat data berubah",
        },
      },
      {
        value: { en: "30", id: "30" },
        label: {
          en: "Relational domain tables across SOP, Risk & Audit",
          id: "Tabel domain relasional untuk SOP, Risk, CAR & Audit",
        },
      },
    ],
  },
  {
    slug: "ticketing",
    code: "E5",
    tabLabel: { en: "Ticket & Mail", id: "Tiket & Email" },
    category: {
      en: "Feature Enhancement · Omnichannel Customer Support",
      id: "Peningkatan Fitur · Customer Support Omnichannel",
    },
    title: {
      en: "Automated IMAP Mail Ingestion, Ticket Intake & KPI Dashboard",
      id: "Otomasi Penarikan Email IMAP, Alur Tiket & Dashboard KPI",
    },
    scopeBadge: {
      en: "Automation & Feature Enhancement",
      id: "Otomasi & Peningkatan Fitur",
    },
    isInternal: true,
    problem: {
      en: "An existing legacy customer support portal (Laravel 5.8) relied on manual email retrieval, faced reliability issues converting submissions from multi-topic frontend ticket forms into tracked tickets, and lacked a unified role-scoped KPI dashboard for monitoring open tickets across channels.",
      id: "Portal customer support legacy (Laravel 5.8) yang sudah berjalan masih mengandalkan penarikan email manual, mengalami kendala saat mengonversi input dari berbagai form tiket frontend menjadi tiket terdaftar, dan belum punya dashboard KPI berbasis role untuk memantau tiket terbuka di semua kanal.",
    },
    built: {
      en: "Engineered three focused enhancements on top of the existing Laravel 5.8 ticketing platform: (1) an automated IMAP email retrieval service & dynamic interval scheduler (5 min to daily) with paginated fetching, UID deduplication, spam filtering, automatic RE: reply threading, and an 8-hour cached mailbox quota monitor; (2) fixes to the multi-topic frontend form intake pipeline (both public web forms and emailed deep-link forms) for reliable ticket creation and routing; and (3) a role-scoped Ticket Analytics Dashboard showing open-ticket matrices, per-channel distribution (Web, Email, Direct Message), and yearly aging indicators.",
      id: "Saya mengembangkan tiga peningkatan terarah di atas platform ticketing Laravel 5.8 yang sudah jalan: (1) service penarikan email IMAP otomatis + scheduler berinterval dinamis (5 menit hingga harian) dengan pagination, deduplikasi UID, filter spam, threading balasan RE: otomatis, plus monitor kapasitas mailbox tiap 8 jam; (2) perbaikan alur intake dari berbagai form tiket frontend (baik form web publik maupun form via link email) agar tiket masuk dan ter-routing dengan stabil; serta (3) Dashboard Analitik Tiket berbasis role untuk memantau matriks tiket terbuka, distribusi kanal (Web, Email, Direct Message), dan indikator umur tiket tahunan.",
    },
    flowHeading: { en: "Architecture Flow", id: "Alur Sistem" },
    flows: [
      {
        label: { en: "Automated Mail Ingestion", id: "Penarikan Email Otomatis" },
        steps: {
          en: [
            "Dynamic Scheduler (DB)",
            "IMAP Paginated Fetch (25/pg)",
            "UID Dedup & Spam Filter",
            "Thread Match (New / RE:)",
            "CS Inbox & Ticket Creation",
          ],
          id: [
            "Scheduler Dinamis (DB)",
            "Tarik IMAP Bertahap (25/hal)",
            "Cek Duplikat UID & Spam",
            "Cocokkan Thread (Baru / RE:)",
            "Inbox CS & Pembuatan Tiket",
          ],
        },
      },
      {
        label: { en: "Frontend Intake & KPI Analytics", id: "Intake Form & Analitik KPI" },
        steps: {
          en: [
            "Public / Linked Topic Forms",
            "Fixed Ticket Intake Pipeline",
            "Role & Region Auto-Routing",
            "Role-Scoped KPI Dashboard",
          ],
          id: [
            "Form Topik Publik / Link",
            "Alur Intake Tiket Stabil",
            "Auto-Routing Role & Area",
            "Dashboard KPI per Role",
          ],
        },
      },
    ],
    extraSection: {
      label: { en: "Key Capabilities", id: "Fitur Utama" },
      items: {
        en: [
          "Dynamic IMAP Sync Intervals",
          "UID Deduplication & RE: Threading",
          "Cached 8h Mailbox Quota Alert",
          "Multi-Topic Form Intake Fixes",
          "Web / Email / DM Channel Split",
          "Role-Scoped Open-Ticket Matrix",
          "Yearly Ticket Aging Badges",
          "Legacy Laravel 5.8 Compatibility",
        ],
        id: [
          "Interval Sync IMAP Dinamis",
          "Deduplikasi UID & Threading RE:",
          "Monitor Kuota Mailbox (Tiap 8 Jam)",
          "Perbaikan Intake Form Multi-Topik",
          "Distribusi Kanal Web / Email / DM",
          "Matriks Tiket Terbuka per Role",
          "Indikator Umur Tiket Tahunan",
          "Kompatibel Legacy Laravel 5.8",
        ],
      },
    },
    challenge: {
      en: "Adding reliable background automation and real-time analytics inside a legacy PHP 7 / Laravel 5.8 codebase with complex multi-role visibility (Admin, Manager, Regional/Area Leads, Staff) and multi-channel tickets without disrupting active CS operations. Solved by isolating mail ingestion and KPI aggregation into dedicated Service classes, deduplicating IMAP UIDs in paginated batches, caching mailbox quota checks to keep page loads fast, and enforcing strict role-scoped SQL queries.",
      id: "Menambahkan otomasi background yang stabil dan analitik real-time ke codebase legacy PHP 7 / Laravel 5.8 dengan aturan visibilitas multi-role (Admin, Manager, Pimpinan Regional/Area, Staff) dan multi-kanal tanpa mengganggu operasional CS yang sedang aktif. Diatasi dengan memisahkan logika penarikan email dan agregasi dashboard ke Service class tersendiri, deduplikasi UID IMAP per batch, caching pengecekan kapasitas mailbox supaya halaman tetap ringan, serta query SQL ketat sesuai cakupan tiap role.",
    },
    stack: {
      en: [
        "PHP 7 / Laravel 5.8",
        "MySQL",
        "IMAP (laravel-imap)",
        "Laravel Scheduler",
        "Laravel Cache",
        "Highcharts",
        "DataTables",
        "Service Layer",
      ],
      id: [
        "PHP 7 / Laravel 5.8",
        "MySQL",
        "IMAP (laravel-imap)",
        "Laravel Scheduler",
        "Laravel Cache",
        "Highcharts",
        "DataTables",
        "Service Layer",
      ],
    },
    metrics: [
      {
        value: { en: "Auto", id: "Auto" },
        label: {
          en: "Configurable IMAP sync replacing manual checks",
          id: "Sync email IMAP terjadwal menggantikan cek manual",
        },
      },
      {
        value: { en: "3", id: "3" },
        label: {
          en: "Channels unified: Web, Email & Direct Message",
          id: "Kanal terpantau: Web, Email & Direct Message",
        },
      },
      {
        value: { en: "8h", id: "8 jam" },
        label: {
          en: "Cached mailbox quota monitor (>=75% alert)",
          id: "Monitor kuota mailbox ter-cache (alert >=75%)",
        },
      },
    ],
  },
]
