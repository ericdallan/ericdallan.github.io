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
      en: "Delivery GPS sensors produced thousands of daily alerts, but warehouse reviews, driver explanations, corrective actions (CAR), and manager approvals were scattered across spreadsheets and emails. Tracking an issue from start to finish took too much manual work.",
      id: "Data GPS armada kirim ribuan catatan anomali setiap hari, tapi pengecekan gudang, klarifikasi driver, dokumen perbaikan (CAR), dan persetujuan atasan masih tercecer di Excel dan email. Susah melacak masalah dari awal sampai beres.",
    },
    built: {
      en: "Working alongside Data Engineers who ran the GPS pipeline, I built a web portal in Laravel 13. It pulls new delivery batches every 5 minutes, plots 7 types of route anomalies on interactive Leaflet maps, and turns flagged issues into trackable CAR forms with 3-step manager approval, auditor checks, and automated email alerts.",
      id: "Bersama tim Data Engineer yang mengolah data GPS, saya membuat portal web dengan Laravel 13. Data kiriman masuk otomatis tiap 5 menit, lalu 7 jenis anomali rute ditampilkan di peta Leaflet. Dari situ, tim bisa langsung meneruskan temuan jadi CAR dengan persetujuan 3 tingkat, pengecekan auditor, dan notifikasi email otomatis.",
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
      en: "Exporting 9-sheet Excel reports used to run out of memory, and GPS disconnect alerts were sometimes missed when data came from direct SQL jobs instead of Laravel. I fixed exports using OpenSpout streaming plus background queues, and added a 5-minute backup check alongside real-time observers so no disconnect alert gets missed.",
      id: "Export laporan Excel 9 sheet sempat bikin server kehabisan memori, dan alert GPS putus kadang terlewat kalau data masuk langsung lewat SQL. Solusinya saya pakai streaming OpenSpout dan queue background untuk export, lalu pasang pengecekan ganda (real-time observer + jadwal tiap 5 menit) agar semua alert pasti terkirim.",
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
      en: "The existing developer reporting tool only tracked one overall deadline per ticket. Teams had no clean way to split work into sub-tasks (coding, user testing, go-live), track rescheduled dates after meetings, or build weekly Gantt reports without formatting Excel by hand.",
      id: "Aplikasi laporan developer yang lama cuma mencatat satu tanggal target per tiket. Tim belum bisa memecah pekerjaan jadi sub-tugas (coding, tes user, deploy), mencatat perubahan jadwal setelah meeting, atau bikin laporan Gantt mingguan tanpa format Excel manual.",
    },
    built: {
      en: "Added a Project Timeline module inside the Laravel 12 app with an Excel-like live table (Tabulator). Developers can edit cells inline with auto-save, pick multiple meeting dates, assign multiple PICs, sync updates both ways with their main issue reports, and export a formatted weekly Gantt chart to Excel in one click.",
      id: "Saya menambahkan modul Project Timeline di aplikasi Laravel 12 ini dengan tabel live mirip Excel (Tabulator). Developer bisa edit langsung dengan auto-save, pilih banyak tanggal meeting, atur beberapa PIC, sinkron dua arah dengan laporan utama, lalu export jadwal Gantt mingguan ke Excel sekali klik.",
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
      en: "Two-way sync can easily cause update loops or overwrite already-finished tickets, and heavy Excel styling can slow PHP down. I added a preview-before-apply step for syncing, locked completed tasks from accidental edits, and processed Gantt exports in 500-row batches with cached cell styles and live =TODAY() formulas.",
      id: "Sinkronisasi dua arah rawan kena loop berulang atau tidak sengaja mengubah tiket yang sudah selesai, dan styling Excel berat bisa bikin PHP lemot. Saya buat tampilan preview sebelum sync diterapkan, kunci otomatis tiket yang sudah Selesai, dan proses export Gantt per 500 baris dengan cache style plus rumus aktif =TODAY().",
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
      en: "Each factory plant and department named SAP materials differently. Names were inconsistent, duplicates piled up, many went over SAP's strict 40-character limit, and cleaning them up in Excel took weeks.",
      id: "Tiap pabrik dan departemen punya cara sendiri menamai material di SAP. Akibatnya nama tidak seragam, banyak data ganda, sering lewat batas 40 karakter SAP, dan merapikannya manual di Excel makan waktu lama.",
    },
    built: {
      en: "Built a Laravel 13 web app that guides staff to name materials using 5 standard templates. It checks the 40-character limit in real time, formats text and sizes automatically (like 250Gx12), suggests names from past records, restricts edits by department PIC, and supports bulk Excel import and export.",
      id: "Saya membuat web app Laravel 13 yang membantu staf menyusun nama material sesuai 5 format baku. Sistem otomatis cek batas 40 karakter secara langsung, rapikan huruf kapital dan ukuran (misal 250Gx12), memberi saran dari data lama, membatasi akses sesuai departemen PIC, dan mendukung import/export Excel massal.",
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
      en: "One SAP material code can exist in several plants, while brand-new material requests don't have a code yet, and large Excel uploads needed to stay fast. I used a combined (material code + plant) unique key, grouped rows by plant in the UI, and built a 2-step OpenSpout importer that saves data in 500/300-row batches.",
      id: "Satu kode material SAP bisa dipakai di beberapa pabrik, sementara pengajuan baru belum punya kode sama sekali, dan upload Excel besar harus tetap cepat. Saya pakai kunci unik gabungan (kode + pabrik), mengelompokkan tampilan per pabrik, dan membuat importer OpenSpout 2 tahap yang menyimpan data per 500/300 baris.",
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
      en: "Company SOPs and confidential Internal Audit files (CARs, Audit Reports, Risk Matrices) were spread across 3 subsidiaries with no central version history. Anyone with a PDF link could forward it, and old audit access approvals never expired even after new findings were added.",
      id: "Dokumen SOP dan file rahasia Audit Internal (CAR, Laporan Audit, Risk Matrix) tersebar di 3 anak perusahaan tanpa riwayat versi terpusat. Link PDF bisa dibagikan bebas, dan izin akses audit lama tetap terbuka walau sudah ada temuan baru.",
    },
    built: {
      en: "Built one Laravel 13 portal (30 tables) covering both SOPs and Internal Audit. For SOPs, it handles new proposals, revision approvals, version history, bulk PDF filename matching, and watermarked in-browser previews. For Audit, it manages versioned CARs, a 4x4 Risk Matrix, auto-filled Excel Audit Reports, and strict data-version access control.",
      id: "Saya membuat satu portal Laravel 13 (30 tabel) untuk SOP sekaligus Audit Internal. Di sisi SOP ada pengajuan baru, persetujuan revisi, riwayat versi, upload PDF massal yang otomatis mencocokkan nama file, dan preview ber-watermark. Di sisi Audit ada CAR berversi, Risk Matrix 4x4, Laporan Audit Excel otomatis, dan kontrol akses ketat.",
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
      en: "Sensitive SOP PDFs couldn't be downloadable via shared URLs, and non-auditors shouldn't keep viewing audit pages after new findings are added. I locked PDF previews behind 10-minute user-specific signed links with strict iframe headers, and built a custom DVAC middleware that automatically expires a user's approval whenever any CAR or report changes.",
      id: "File PDF SOP tidak boleh bisa di-download lewat link yang diteruskan, dan non-auditor tidak boleh tetap bisa melihat halaman audit kalau ada temuan baru. Preview PDF saya kunci dengan signed URL khusus user yang habis dalam 10 menit, dan akses audit saya jaga pakai middleware DVAC yang otomatis meminta izin ulang setiap kali data CAR atau laporan berubah.",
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
      en: "An older customer support portal (Laravel 5.8) still required staff to pull incoming emails by hand, had bugs when saving tickets from public web forms, and had no dashboard to show how many tickets were open per channel.",
      id: "Portal customer service lama (Laravel 5.8) masih harus tarik email masuk secara manual, sering gagal menyimpan tiket dari form website publik, dan belum punya dashboard untuk melihat jumlah tiket terbuka di tiap kanal.",
    },
    built: {
      en: "Added three practical upgrades inside the existing Laravel 5.8 app: an automatic IMAP email fetcher with configurable schedules (every 5 minutes to daily) and spam/reply handling, bug fixes for public ticket forms so submissions route properly, and a KPI dashboard showing open tickets across Web, Email, and Direct Message by user role.",
      id: "Saya tambahkan tiga perbaikan langsung di aplikasi Laravel 5.8 yang sudah berjalan: penarik email IMAP otomatis dengan jadwal fleksibel (5 menit sampai harian) plus filter spam dan balasan, perbaikan form tiket publik agar masuk ke PIC yang tepat, serta dashboard KPI tiket terbuka untuk kanal Web, Email, dan Direct Message sesuai role.",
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
      en: "Upgrading an active PHP 7 / Laravel 5.8 app without breaking live CS operations or showing tickets to the wrong regional manager. I isolated mail fetching and dashboard queries into clean Service classes, fetched emails in 25-message pages with UID deduplication, cached mailbox storage checks for 8 hours, and scoped every query by role.",
      id: "Menambah fitur ke aplikasi lama PHP 7 / Laravel 5.8 tanpa mengganggu tim CS yang sedang aktif bekerja dan tanpa salah menampilkan tiket antar wilayah. Logika tarik email dan dashboard saya pisahkan ke Service class sendiri, email ditarik per 25 pesan agar tidak duplikat, cek kapasitas inbox di-cache 8 jam, dan semua query dibatasi ketat sesuai role.",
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
