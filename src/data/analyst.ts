import type { AnalystProject } from "@/types/portfolio"

export const ANALYST_ARCHIVE_URL =
  "https://drive.google.com/drive/folders/1x9OoRcKJd_ROL3LBcFxqNqrdwLxVhBLb"

export const ANALYST_PROJECTS: AnalystProject[] = [
  {
    id: "sa-01",
    context: {
      en: "Internship — PT Jasamarga Related Business",
      id: "Magang — PT Jasamarga Related Business",
    },
    title: {
      en: "Digital Ad Booking System",
      id: "Sistem Pemesanan Iklan Digital",
    },
    category: { en: "Web Platform", id: "Web Platform" },
    description: {
      en: "Designed a web platform to move highway ad slot bookings online, covering price negotiation, site survey scheduling, and payment tracking previously done via phone and email.",
      id: "Merancang sistem web untuk memindahkan pemesanan slot iklan tol ke online, mulai dari negosiasi harga, jadwal survei lokasi, sampai pembayaran yang sebelumnya lewat telepon dan email.",
    },
    features: {
      en: [
        "Self-service Ad Booking",
        "Survey Scheduling",
        "Price Negotiation",
        "Online Payment",
        "Live Chat Admin",
        "Q&A Forum",
      ],
      id: [
        "Pemesanan Iklan Mandiri",
        "Penjadwalan Survei",
        "Negosiasi Harga",
        "Pembayaran Online",
        "Live Chat Admin",
        "Forum T&J",
      ],
    },
    deliverables: {
      en: ["UML Diagrams", "ERD", "Figma UI/UX", "PHP/Laravel"],
      id: ["Diagram UML", "ERD", "Figma UI/UX", "PHP/Laravel"],
    },
  },
  {
    id: "sa-02",
    context: { en: "Doc District", id: "Doc District" },
    title: {
      en: "Village Document Submission System",
      id: "Sistem Informasi Pengajuan Dokumen Desa",
    },
    category: { en: "E-Government", id: "E-Government" },
    description: {
      en: "Moved village letter requests (domicile, business, and aid letters) online so residents don't have to queue at the village office and can check request status from home.",
      id: "Membuat pengajuan surat desa (SKU, SKTM, dll.) bisa dilakukan online supaya warga tidak perlu antre lama di kantor desa dan bisa cek progres surat dari rumah.",
    },
    features: {
      en: [
        "Online Submission",
        "Real-time Status Tracking",
        "Document Management",
        "Info Portal",
      ],
      id: [
        "Pengajuan Online",
        "Pelacakan Status Real-time",
        "Manajemen Dokumen",
        "Portal Informasi",
      ],
    },
    deliverables: {
      en: ["System Requirements", "UML Diagrams", "Wireframe"],
      id: ["Kebutuhan Sistem", "Diagram UML", "Wireframe"],
    },
  },
  {
    id: "sa-03",
    context: {
      en: "Elaeis — PT. Inti Indosawit Subur",
      id: "Elaeis — PT. Inti Indosawit Subur",
    },
    title: {
      en: "Palm Oil E-Commerce System",
      id: "Sistem E-Commerce Minyak Sawit",
    },
    category: { en: "E-Commerce", id: "E-Commerce" },
    description: {
      en: "Designed a B2B online ordering system for palm oil products with a product catalog, order tracking, multiple payment options, and a sales summary dashboard.",
      id: "Merancang aplikasi pemesanan online B2B untuk produk minyak sawit, lengkap dengan katalog, pelacakan pesanan, pilihan pembayaran, dan ringkasan penjualan.",
    },
    features: {
      en: [
        "Product Catalog",
        "Shopping Cart",
        "Multi-payment",
        "Order Tracking",
        "Sales Analytics",
      ],
      id: [
        "Katalog Produk",
        "Keranjang Belanja",
        "Multi-pembayaran",
        "Pelacakan Pesanan",
        "Analitik Penjualan",
      ],
    },
    deliverables: {
      en: ["Business Requirements", "ERD", "UI Design"],
      id: ["Kebutuhan Bisnis", "ERD", "Desain UI"],
    },
  },
  {
    id: "sa-04",
    context: {
      en: "Final Project — Telkom University",
      id: "Tugas Akhir — Universitas Telkom",
    },
    title: {
      en: "Babagi Travel — Umrah Travel Crowdsourcing",
      id: "Babagi Travel — Crowdsourcing Travel Umrah",
    },
    category: { en: "Crowdsourcing", id: "Crowdsourcing" },
    description: {
      en: "Designed a platform where Umrah pilgrims can verify licensed travel agencies against Ministry of Religious Affairs (Kemenag) data and compare packages. My focus was the Verification Module.",
      id: "Merancang platform bagi calon jamaah untuk mengecek izin biro travel Umrah berdasarkan data Kemenag dan membandingkan paket. Fokus pengerjaan saya ada di Modul Verifikasi.",
    },
    features: {
      en: [
        "SIMPU Kemenag Verification",
        "Package Comparison",
        "Review System",
        "Document Verification",
        "Travel Registration",
      ],
      id: [
        "Verifikasi SIMPU Kemenag",
        "Perbandingan Paket",
        "Sistem Review",
        "Verifikasi Dokumen",
        "Pendaftaran Travel",
      ],
    },
    deliverables: {
      en: ["Iterative Incremental", "UML Diagrams", "Figma"],
      id: ["Iterative Incremental", "Diagram UML", "Figma"],
    },
    docsUrl: ANALYST_ARCHIVE_URL,
  },
]
