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
      en: "Designed a web platform to digitize ad slot booking — covering price negotiation, survey scheduling, and online payment previously handled manually via phone and email.",
      id: "Merancang platform web untuk digitasi proses pemesanan slot iklan — mencakup negosiasi harga, penjadwalan survei, dan pembayaran online yang sebelumnya dilakukan manual via telepon dan email.",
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
      en: "Digitized village administrative document services (residency letters, poverty certificates, etc.) to reduce queues at the village office and provide residents with real-time submission status tracking.",
      id: "Digitasi layanan surat-menyurat desa (SKU, SKTM, dll.) untuk memangkas antrean di kantor desa dan memberikan pelacakan status pengajuan secara real-time kepada warga.",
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
      en: "Designed a B2B e-commerce system to sell palm oil products online — including product catalog, order tracking, multi-payment, and a sales analytics dashboard.",
      id: "Merancang sistem e-commerce B2B untuk menjual produk minyak sawit secara online — mencakup katalog produk, pelacakan pesanan, multi-metode pembayaran, dan dashboard analitik penjualan.",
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
      en: "Designed a crowdsourcing platform to help Umrah pilgrims verify and compare travel agencies using Kemenag registry data. Built with Iterative Incremental methodology, focused on the Verification Module.",
      id: "Merancang platform crowdsourcing untuk membantu calon jamaah Umrah memverifikasi dan membandingkan biro travel berdasarkan data Kemenag. Dikembangkan dengan metode Iterative Incremental, fokus pada Modul Verifikasi.",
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
