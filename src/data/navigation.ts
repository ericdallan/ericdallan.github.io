import {
  BriefcaseIcon,
  Building2Icon,
  FileCode2Icon,
  FolderKanbanIcon,
  Gamepad2Icon,
  HomeIcon,
  MailIcon,
} from "lucide-react"
import type { NavItem } from "@/types/portfolio"

export const NAV_ITEMS: NavItem[] = [
  {
    id: "overview",
    path: "/",
    label: { en: "Overview", id: "Ringkasan" },
    meta: { en: "Home", id: "Beranda" },
    icon: HomeIcon,
  },
  {
    id: "experience",
    path: "/experience",
    label: { en: "Experience", id: "Pengalaman" },
    meta: { en: "3 roles", id: "3 posisi" },
    icon: BriefcaseIcon,
  },
  {
    id: "enterprise",
    path: "/enterprise",
    label: { en: "Enterprise", id: "Enterprise" },
    meta: { en: "E1–E5", id: "E1–E5" },
    isMonoMeta: true,
    icon: Building2Icon,
  },
  {
    id: "commercial",
    path: "/commercial",
    label: { en: "Projects & Demos", id: "Proyek & Demo" },
    meta: { en: "Demos + 10", id: "Demo + 10" },
    icon: FolderKanbanIcon,
  },
  {
    id: "analyst",
    path: "/analyst",
    label: { en: "System Analyst", id: "Analis Sistem" },
    meta: { en: "4 docs", id: "4 proyek" },
    icon: FileCode2Icon,
  },
  {
    id: "arcade",
    path: "/arcade",
    label: { en: "Arcade", id: "Arcade" },
    meta: { en: "10 games", id: "10 game" },
    icon: Gamepad2Icon,
  },
  {
    id: "contact",
    path: "/contact",
    label: { en: "Contact", id: "Kontak" },
    meta: { en: "5 links", id: "5 tautan" },
    icon: MailIcon,
  },
]
