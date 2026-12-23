import {
  BriefcaseBusinessIcon,
  Building2Icon,
  FileCode2Icon,
  FolderGit2Icon,
  FolderKanbanIcon,
  FolderOpenIcon,
  GlobeIcon,
  MailIcon,
} from "lucide-react"
import type {
  ContactChannel,
  LocalizedText,
  ProfileFact,
  QuickEntry,
} from "@/types/portfolio"

export const PROFILE = {
  fullName: "Subagja Eric Dallan",
  shortName: "Eric Dallan",
  initials: "ED",
  location: "Bekasi, Jawa Barat, Indonesia",
  email: "ericsubagja66@gmail.com",
  currentRoleBadge: {
    en: "Full Stack Web Developer · PT Niramas Utama",
    id: "Full Stack Web Developer · PT Niramas Utama",
  } satisfies LocalizedText,
  currentRolePeriod: {
    en: "May 2026–Present",
    id: "Mei 2026–Sekarang",
  } satisfies LocalizedText,
  sidebarSubtitle: {
    en: "Full Stack Web Developer",
    id: "Full Stack Web Developer",
  } satisfies LocalizedText,
  bioParagraphs: {
    en: [
      "I engineer internal enterprise web applications — workflow automation, Leaflet.js logistics analytics, SAP master data governance, multi-entity SOP & DVAC audit platforms, and legacy IMAP ticketing pipelines.",
      "Previously Full Stack Developer & External Auditor at PT. Integrasindo Multi Kreasi, building commercial accounting (inni Akun Digi) and POS (inni POS) systems from scratch with audit-grade data integrity.",
    ],
    id: [
      "Saya merancang dan membangun aplikasi web internal enterprise — mencakup otomasi workflow, analitik logistik Leaflet.js, standardisasi master data SAP, portal SOP & audit DVAC multi-entitas, hingga otomasi email IMAP.",
      "Sebelumnya Full Stack Developer sekaligus Auditor Eksternal di PT. Integrasindo Multi Kreasi, membangun aplikasi akuntansi (inni Akun Digi) dan kasir (inni POS) dari nol dengan fokus integritas data.",
    ],
  },
  primaryCta: {
    en: "Explore Enterprise Cases",
    id: "Lihat Proyek Enterprise",
  } satisfies LocalizedText,
  secondaryCta: {
    en: "Try Live Demos",
    id: "Coba Demo Langsung",
  } satisfies LocalizedText,
  contactCta: {
    en: "Contact",
    id: "Hubungi Saya",
  } satisfies LocalizedText,
}

export const PROFILE_FACTS: ProfileFact[] = [
  {
    label: { en: "Current Role", id: "Posisi Saat Ini" },
    value: { en: "PT Niramas Utama (Contract)", id: "PT Niramas Utama (Kontrak)" },
  },
  {
    label: { en: "Previous Role", id: "Posisi Sebelumnya" },
    value: { en: "PT. Integrasindo Multi Kreasi", id: "PT. Integrasindo Multi Kreasi" },
  },
  {
    label: { en: "Core Stack", id: "Teknologi Utama" },
    value: {
      en: "Laravel 13 · React · MySQL · Leaflet",
      id: "Laravel 13 · React · MySQL · Leaflet",
    },
  },
  {
    label: { en: "Portfolio Scope", id: "Isi Portofolio" },
    value: {
      en: "13 Case Studies · 5 Live Demos",
      id: "13 Studi Kasus · 5 Demo Publik",
    },
  },
]

export const QUICK_ENTRIES: QuickEntry[] = [
  {
    path: "/enterprise",
    title: { en: "Enterprise Systems", id: "Sistem Enterprise" },
    count: { en: "E1–E5", id: "E1–E5" },
    description: {
      en: "Logistics anomaly & CAR compliance portal, Tabulator Gantt timeline, SAP naming governance, multi-entity SOP & DVAC audit, and IMAP automation.",
      id: "Portal anomali logistik & CAR, live grid Gantt Tabulator, generator penamaan SAP, portal SOP & audit DVAC multi-entitas, serta otomasi IMAP.",
    },
    actionLabel: { en: "Open Enterprise", id: "Buka Enterprise" },
    icon: Building2Icon,
  },
  {
    path: "/commercial",
    title: { en: "Projects & Demos", id: "Proyek & Demo" },
    count: { en: "Demos + 8", id: "Demo + 8" },
    description: {
      en: "Try Website Iklan JMRB (Tol Purbaleunyi simulator), Footballnesia, SIBKAT Cianjur, inni Akun Digi & inni POS live, plus 8 architecture deep-dives.",
      id: "Coba langsung Website Iklan JMRB (simulator Tol Purbaleunyi), Footballnesia, SIBKAT Cianjur, inni Akun Digi & inni POS, plus 8 bedah arsitektur.",
    },
    actionLabel: { en: "Open Projects & Demos", id: "Buka Proyek & Demo" },
    icon: FolderKanbanIcon,
  },
  {
    path: "/analyst",
    title: { en: "System Analyst", id: "Analis Sistem" },
    count: { en: "4 Docs", id: "4 Proyek" },
    description: {
      en: "SDLC specifications, UML diagrams, ERDs, and Figma blueprints across digital ad booking, e-government, B2B e-commerce, and Umrah verification.",
      id: "Spesifikasi SDLC, diagram UML, ERD, dan rancangan Figma untuk pemesanan iklan digital, layanan desa, e-commerce B2B, dan verifikasi travel Umrah.",
    },
    actionLabel: { en: "Open Analyst", id: "Buka Analis" },
    icon: FileCode2Icon,
  },
]

export const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: "linkedin",
    label: { en: "LinkedIn", id: "LinkedIn" },
    value: "linkedin.com/in/subagja-eric-dallan",
    isMonoValue: true,
    description: {
      en: "Career history, endorsements, and direct recruiter messaging.",
      id: "Riwayat karier lengkap dan pesan langsung untuk rekrutmen.",
    },
    href: "https://www.linkedin.com/in/subagja-eric-dallan-5723811b9/",
    external: true,
    icon: BriefcaseBusinessIcon,
  },
  {
    id: "email",
    label: { en: "Email", id: "Email" },
    value: "ericsubagja66@gmail.com",
    isMonoValue: true,
    description: {
      en: "Direct email for technical roles, architecture discussions, or inquiries.",
      id: "Email langsung untuk diskusi peran teknis atau pertanyaan kerja sama.",
    },
    href: "mailto:ericsubagja66@gmail.com",
    external: false,
    copyable: true,
    icon: MailIcon,
  },
  {
    id: "github",
    label: { en: "GitHub", id: "GitHub" },
    value: "github.com/ericdallan",
    isMonoValue: true,
    description: {
      en: "Public repositories, portfolio source, and technical experiments.",
      id: "Repositori publik, source code portofolio, dan eksplorasi teknis.",
    },
    href: "https://github.com/ericdallan",
    external: true,
    icon: FolderGit2Icon,
  },
  {
    id: "gdrive",
    label: { en: "System Analyst Archive", id: "Arsip Analis Sistem" },
    value: "Google Drive — UML, ERD & Figma",
    isMonoValue: false,
    description: {
      en: "Full UML diagrams, ERD documentation, and Figma prototypes.",
      id: "Dokumentasi lengkap diagram UML, ERD, dan desain Figma.",
    },
    href: "https://drive.google.com/drive/folders/1x9OoRcKJd_ROL3LBcFxqNqrdwLxVhBLb",
    external: true,
    icon: FolderOpenIcon,
  },
  {
    id: "company",
    label: { en: "inni Akun Digi", id: "inni Akun Digi" },
    value: "inniakundigi.co.id",
    isMonoValue: true,
    description: {
      en: "Product site for the commercial accounting & POS suite I built.",
      id: "Website produk aplikasi akuntansi dan kasir (POS) yang saya bangun.",
    },
    href: "https://inniakundigi.co.id",
    external: true,
    icon: GlobeIcon,
  },
]

export const UI_COPY = {
  portfolioLabel: { en: "Portfolio", id: "Portofolio" } satisfies LocalizedText,
  languageLabel: { en: "Language", id: "Bahasa" } satisfies LocalizedText,
  themeLabel: { en: "Theme", id: "Tema" } satisfies LocalizedText,
  darkMode: { en: "Dark", id: "Gelap" } satisfies LocalizedText,
  lightMode: { en: "Light", id: "Terang" } satisfies LocalizedText,
  themeTooltips: {
    darkActive: { en: "Dark mode (Active)", id: "Mode Gelap (Aktif)" },
    lightActive: { en: "Light mode (Active)", id: "Mode Terang (Aktif)" },
    switchDark: { en: "Switch to Dark mode", id: "Ganti ke Mode Gelap" },
    switchLight: { en: "Switch to Light mode", id: "Ganti ke Mode Terang" },
  },
  toasts: {
    localeEn: { en: "Language set to English", id: "Language set to English" },
    localeId: {
      en: "Bahasa diubah ke Indonesia",
      id: "Bahasa diubah ke Indonesia",
    },
    themeDark: { en: "Dark theme enabled", id: "Tema Gelap aktif" },
    themeLight: { en: "Light theme enabled", id: "Tema Terang aktif" },
    emailCopied: {
      en: "Email copied to clipboard",
      id: "Alamat email tersalin",
    },
    emailCopyFailed: {
      en: "Unable to copy email",
      id: "Gagal menyalin email",
    },
  },
  commandPalette: {
    triggerLabel: { en: "Jump to…", id: "Cari cepat…" },
    dialogTitle: { en: "Quick Navigation", id: "Navigasi Cepat" },
    dialogDescription: {
      en: "Jump to any page, case study, demo, or toggle preferences.",
      id: "Buka halaman, studi kasus, demo, atau ubah preferensi dengan cepat.",
    },
    placeholder: {
      en: "Search pages, case studies (E1–E5, 01–06), demos, or actions…",
      id: "Cari halaman, studi kasus (E1–E5, 01–06), demo, atau aksi…",
    },
    empty: { en: "No matching results.", id: "Tidak ada hasil yang cocok." },
    groups: {
      pages: { en: "Pages", id: "Halaman" },
      enterprise: { en: "Enterprise Case Studies", id: "Studi Kasus Enterprise" },
      commercial: { en: "Public Demos & Cases", id: "Demo Publik & Studi Kasus" },
      actions: { en: "Quick Actions", id: "Aksi Cepat" },
    },
    actions: {
      copyEmail: { en: "Copy email address", id: "Salin alamat email" },
      printCv: { en: "Print / Save PDF CV", id: "Cetak / Simpan PDF CV" },
      lofiToggle: { en: "Play / Pause Lo-Fi", id: "Putar / Jeda Lo-Fi" },
      lofiNext: { en: "Next Lo-Fi Track", id: "Lagu Lo-Fi Berikutnya" },
    },
  },
  lofiPlayer: {
    title: { en: "Lo-Fi Radio", id: "Radio Lo-Fi" },
    playing: { en: "Playing", id: "Diputar" },
    paused: { en: "Paused", id: "Jeda" },
    play: { en: "Play", id: "Putar" },
    pause: { en: "Pause", id: "Jeda" },
    prev: { en: "Previous track", id: "Lagu sebelumnya" },
    next: { en: "Next track", id: "Lagu berikutnya" },
    rewind: { en: "Rewind 10 seconds", id: "Mundur 10 detik" },
    forward: { en: "Forward 10 seconds", id: "Maju 10 detik" },
    seekLabel: { en: "Seek track position", id: "Geser durasi lagu" },
    volume: { en: "Volume", id: "Volume" },
    playlistHeading: { en: "Lo-Fi Playlist", id: "Playlist Lo-Fi" },
    openPlaylist: {
      en: "Open playlist, volume & YouTube",
      id: "Buka playlist, volume & YouTube",
    },
    lofiTab: { en: "Lo-Fi MP3", id: "Lo-Fi MP3" },
    ytInputPlaceholder: {
      en: "Paste YouTube video or playlist URL…",
      id: "Tempel URL video atau playlist YouTube…",
    },
    ytTitlePlaceholder: {
      en: "Optional title for saved list…",
      id: "Judul opsional untuk daftar tersimpan…",
    },
    ytSave: { en: "Save", id: "Simpan" },
    ytStop: { en: "Stop YouTube", id: "Hentikan YouTube" },
    ytAutoNextHint: {
      en: "Auto-next when video ends",
      id: "Lanjut otomatis saat selesai",
    },
    ytShuffleOn: { en: "Shuffle On", id: "Acak Aktif" },
    ytShuffleOff: { en: "In Order", id: "Urut" },
    ytSavedToast: {
      en: "Saved to your YouTube list",
      id: "Tersimpan ke daftar YouTube",
    },
    ytNoMatch: {
      en: "No matching preset — paste any YouTube video/playlist URL or search above.",
      id: "Tidak ada preset cocok — tempel URL video/playlist YouTube atau cari di atas.",
    },
  },
  printResume: {
    buttonLabel: { en: "Print / PDF CV", id: "Cetak / PDF CV" },
  },
  simulator: {
    buttonLabel: { en: "Interactive Simulator", id: "Simulasi Interaktif" },
    badgeLabel: { en: "Live Sandbox", id: "Sandbox Interaktif" },
  },
  arcadePage: {
    title: { en: "Arcade", id: "Arcade" },
    subtitle: {
      en: "Six interactive minigames — enterprise SLA & SAP challenges from my current work alongside pixel RPG and arcade classics.",
      id: "Enam minigame interaktif — mulai dari simulasi SLA & SAP kerjaan saat ini sampai pixel RPG dan game klasik.",
    },
    dispatchTab: { en: "Ops Dispatch", id: "Ops Dispatch" },
    sapTab: { en: "SAP 40-Char", id: "SAP 40-Char" },
    auditTab: { en: "Audit Catch", id: "Audit Catch" },
    rpgTab: { en: "Pixel RPG", id: "Pixel RPG" },
    hopperTab: { en: "Bug Hopper", id: "Bug Hopper" },
    snakeTab: { en: "Snake", id: "Snake" },
    controlsHeading: { en: "Controls & Rules", id: "Kontrol & Aturan" },
    scoringHeading: { en: "Scoring", id: "Poin" },
    currentWorkBadge: { en: "Current Work", id: "Kerjaan Saat Ini" },
  },
  footer: {
    en: "© 2026 Subagja Eric Dallan",
    id: "© 2026 Subagja Eric Dallan",
  } satisfies LocalizedText,
  caseLabels: {
    problem: { en: "Problem", id: "Masalahnya" },
    built: { en: "What I Built", id: "Yang Saya Buat" },
    challenge: { en: "Key Challenge", id: "Tantangan Terbesar" },
    stack: { en: "Tech Stack", id: "Teknologi" },
    result: { en: "Result", id: "Hasil" },
    internalApp: { en: "Internal Enterprise App", id: "Aplikasi Internal" },
    internalNote: {
      en: "Public URL omitted for internal confidentiality. Architecture and workflows are sanitized for portfolio review.",
      id: "Link demo publik dibatasi karena sistem internal. Arsitektur dan alur kerja dirangkum secara aman untuk portofolio.",
    },
    prevCase: { en: "Previous", id: "Sebelumnya" },
    nextCase: { en: "Next", id: "Berikutnya" },
    openLiveDemo: { en: "Open Live Demo", id: "Buka Demo Live" },
  },
  experiencePage: {
    title: { en: "Work Experience", id: "Riwayat Pekerjaan" },
    subtitle: {
      en: "Select a role to inspect full responsibilities, stack, and jump straight to its case studies.",
      id: "Pilih posisi untuk melihat detail kontribusi, tech stack, dan langsung buka studi kasus terkait.",
    },
    currentBadge: { en: "Current", id: "Saat Ini" },
    highlightsTitle: { en: "Key Contributions", id: "Kontribusi Utama" },
    skillsTitle: { en: "Skills & Stack", id: "Teknologi & Keahlian" },
  },
  enterprisePage: {
    title: { en: "PT Niramas Utama — Enterprise Projects", id: "PT Niramas Utama — Proyek Enterprise" },
    subtitle: {
      en: "5 internal enterprise systems built on Laravel 5.8–13. Switch tabs or use ← / → keys.",
      id: "5 sistem enterprise internal berbasis Laravel 5.8–13. Pindah tab atau gunakan tombol ← / →.",
    },
  },
  commercialPage: {
    title: { en: "Live Demos & Engineering Cases", id: "Demo Langsung & Studi Kasus" },
    subtitle: {
      en: "Live web apps (Website Iklan JMRB, Footballnesia, SIBKAT Cianjur) and commercial accounting/POS products (inni Akun Digi & inni POS) — try live demos or inspect 8 engineering cases.",
      id: "Aplikasi web live (Website Iklan JMRB, Footballnesia, SIBKAT Cianjur) serta produk akuntansi & kasir komersial (inni Akun Digi & inni POS) — coba demo langsung atau bedah 8 studi kasus.",
    },
    demosTab: { en: "Live Demos & Products", id: "Demo & Produk" },
    casesTab: { en: "Engineering Cases", id: "Studi Kasus" },
    casesCallout: {
      en: "Inspect the architecture behind these live apps (Tol Purbaleunyi OSRM maps, Footballnesia sync & visual pitch, SIBKAT GIS, POS sync locking, WAC inventory, licensing, and desktop packaging).",
      id: "Lihat arsitektur di balik aplikasi live ini (peta OSRM Tol Purbaleunyi, sync & pitch Footballnesia, GIS SIBKAT, sinkronisasi POS, stok WAC, lisensi, dan installer offline).",
    },
    inspectCases: { en: "Open 8 engineering cases", id: "Buka 8 studi kasus teknis" },
  },
  analystPage: {
    title: { en: "System Analyst Portfolio", id: "Portofolio Analis Sistem" },
    subtitle: {
      en: "Requirement analysis, UML modeling, ERD design, and Figma blueprints across 4 domains. Full artifacts are hosted in the Drive archive.",
      id: "Riset kebutuhan, pemodelan UML, desain ERD, dan rancangan Figma di 4 domain bisnis. Seluruh dokumen tersedia di arsip Google Drive.",
    },
    openArchive: { en: "Open Google Drive Archive", id: "Buka Arsip Google Drive" },
    scopeLabel: { en: "Scope", id: "Cakupan" },
    deliverablesLabel: { en: "Artifacts", id: "Dokumen" },
  },
  contactPage: {
    title: { en: "Get in Touch", id: "Hubungi Saya" },
    subtitle: {
      en: "Open to technical discussions, Full Stack roles, and enterprise systems engineering.",
      id: "Terbuka untuk diskusi teknis, peluang Full Stack Web Developer, dan pengembangan sistem enterprise.",
    },
    copyEmail: { en: "Copy", id: "Salin" },
    copied: { en: "Copied", id: "Tersalin" },
    openLink: { en: "Open", id: "Buka" },
    sendEmail: { en: "Send email", id: "Kirim email" },
    workingContextLine: {
      en: "Based in Bekasi, Jawa Barat, Indonesia · Full Stack Web Developer (Contract) at PT Niramas Utama",
      id: "Berdomisili di Bekasi, Jawa Barat, Indonesia · Full Stack Web Developer (Kontrak) di PT Niramas Utama",
    },
  },
}
