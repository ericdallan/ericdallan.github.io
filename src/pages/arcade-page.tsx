import * as React from "react"
import { Link } from "react-router-dom"
import {
  ArrowRightIcon,
  Gamepad2Icon,
  KeyboardIcon,
  TrophyIcon,
} from "lucide-react"

import { AuditCatch } from "@/components/arcade/audit-catch"
import { BugHopper } from "@/components/arcade/bug-hopper"
import { OpsDispatch } from "@/components/arcade/ops-dispatch"
import { PixelRpg } from "@/components/arcade/pixel-rpg"
import { SapPrefixSprint } from "@/components/arcade/sap-prefix-sprint"
import { TerminalSnake } from "@/components/arcade/terminal-snake"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useLanguage } from "@/context/language-context"
import { UI_COPY } from "@/data/profile"

type ArcadeTab = "dispatch" | "sap" | "audit" | "rpg" | "hopper" | "snake"

interface GameGuide {
  title: { en: string; id: string }
  isCurrentWork?: boolean
  summary: { en: string; id: string }
  keys: string[]
  keyNote: { en: string; id: string }
  rules: { en: string[]; id: string[] }
  relatedCase?: {
    path: string
    label: { en: string; id: string }
  }
}

const GAME_GUIDES: Record<ArcadeTab, GameGuide> = {
  dispatch: {
    title: { en: "Ops Dispatch (SLA Triage)", id: "Ops Dispatch (Triage SLA)" },
    isCurrentWork: true,
    summary: {
      en: "Inspired by my current enterprise systems at PT Niramas Utama — route GPS anomalies, SAP requests, SOP access, and IMAP spam before each 5s SLA expires.",
      id: "Terinspirasi dari sistem enterprise di PT Niramas Utama — arahkan anomali GPS, permintaan SAP, akses SOP, dan spam IMAP sebelum SLA 5 detik habis.",
    },
    keys: ["1", "2", "3", "4"],
    keyNote: {
      en: "Press 1–4 on desktop or tap any destination queue button.",
      id: "Tekan tombol 1–4 di keyboard atau klik tombol tujuan pipeline.",
    },
    rules: {
      en: [
        "Correct route within 5s SLA (+15 pts; +20 pts at 4+ streak)",
        "Wrong pipeline or SLA timeout breaks streak (-5 pts)",
        "Track your live SLA On-Time percentage across a 35s shift",
      ],
      id: [
        "Rute tepat sebelum SLA 5 detik (+15 poin; +20 saat streak 4+)",
        "Salah pipeline atau lewat SLA memutus streak (-5 poin)",
        "Pantau persentase SLA Tepat Waktu selama shift 35 detik",
      ],
    },
    relatedCase: {
      path: "/enterprise/logistics",
      label: { en: "Inspect E1 Logistics & E5 IMAP", id: "Lihat E1 Logistik & E5 IMAP" },
    },
  },
  sap: {
    title: { en: "SAP 40-Char Naming Sprint", id: "SAP 40-Char Naming Sprint" },
    isCurrentWork: true,
    summary: {
      en: "Inspired by E3 (SAP Material Naming Governance) — clean messy ERP descriptions into valid standardized names under the strict 40-character SAP limit.",
      id: "Terinspirasi dari E3 (Standardisasi Nama SAP) — rapikan deskripsi material ERP yang berantakan agar lolos batas ketat 40 karakter SAP.",
    },
    keys: ["Click", "Enter"],
    keyNote: {
      en: "Toggle normalization transforms, then press Enter or Commit.",
      id: "Aktifkan tombol normalisasi, lalu tekan Enter atau Simpan ke ERP.",
    },
    rules: {
      en: [
        "Attach the required material group prefix (FG / PK / RM / SR)",
        "Enforce UPPERCASE and lowercase 'x' before digits",
        "Trim filler words to fit strictly ≤ 40 characters (+20 pts each)",
      ],
      id: [
        "Pasang prefix grup material yang wajib (FG / PK / RM / SR)",
        "Terapkan HURUF KAPITAL dan 'x' kecil sebelum angka",
        "Ringkas kata agar pas ≤ 40 karakter (+20 poin per material)",
      ],
    },
    relatedCase: {
      path: "/enterprise/sap-naming",
      label: { en: "Inspect E3 SAP Naming", id: "Lihat Studi Kasus E3 SAP" },
    },
  },
  audit: {
    title: { en: "Audit Catch (30s)", id: "Audit Catch (30 dtk)" },
    summary: {
      en: "Fast-paced double-entry accounting triage inspired by my External Auditor & POS Sync experience.",
      id: "Simulasi cepat pemeriksaan jurnal akuntansi yang terinspirasi dari pengalaman Auditor Eksternal & POS Sync.",
    },
    keys: ["Click"],
    keyNote: {
      en: "Use the Approve or Flag Mismatch buttons under each voucher.",
      id: "Gunakan tombol Setujui atau Tandai Selisih di bawah tiap voucher.",
    },
    rules: {
      en: [
        "Approve entries where Debit equals Credit (+10 pts)",
        "Flag entries with unbalanced totals (+10 pts)",
        "Wrong call breaks streak (-5 pts)",
      ],
      id: [
        "Setujui jurnal yang Debit = Kredit (+10 poin)",
        "Tandai jurnal yang nominalnya selisih (+10 poin)",
        "Keputusan keliru memutus streak (-5 poin)",
      ],
    },
    relatedCase: {
      path: "/commercial/sync",
      label: { en: "Inspect 01 POS Sync Engine", id: "Lihat Studi Kasus 01 POS Sync" },
    },
  },
  rpg: {
    title: { en: "Pixel Quest RPG", id: "Pixel Quest RPG" },
    summary: {
      en: "Turn-based top-down pixel dungeon RPG — slash bug slimes and floor bosses, loot chests, level up, and descend deeper.",
      id: "RPG dungeon pixel top-down — tebas bug slime & boss tiap lantai, buka peti loot, naik level, dan masuk ke lantai lebih dalam.",
    },
    keys: ["↑", "↓", "←", "→", "Space"],
    keyNote: {
      en: "Bump into adjacent enemies or press Space to slash all nearby bugs.",
      id: "Tabrak musuh di sebelah atau tekan Spasi untuk menebas semua bug di sekitar.",
    },
    rules: {
      en: [
        "Clear all bugs on the floor to unlock the GO portal",
        "Step on chests for +25 HP potions or +3 ATK blades",
        "Earn XP to level up (full HP restore + permanent ATK)",
        "Deepest floor reached is saved automatically",
      ],
      id: [
        "Kalahkan semua bug di lantai untuk membuka portal GO",
        "Ambil peti untuk potion +25 HP atau pedang +3 ATK",
        "Kumpulkan XP untuk naik level (HP penuh + bonus ATK)",
        "Lantai terdalam tersimpan otomatis di browser",
      ],
    },
  },
  hopper: {
    title: { en: "Bug Hopper", id: "Bug Hopper" },
    summary: {
      en: "Side-scrolling platformer inspired by classic Mario Bros — jump over pipes, stomp bugs, and bump ? blocks.",
      id: "Platformer side-scrolling ala Mario Bros — lompati pipa, injak bug dari atas, dan sundul blok ?.",
    },
    keys: ["Space", "↑", "W"],
    keyNote: {
      en: "Tap twice mid-air for double jump (or click / tap the canvas).",
      id: "Tekan dua kali di udara untuk double-jump (atau klik / tap layar).",
    },
    rules: {
      en: [
        "Stomp patrolling bugs from above (+20 pts & bounce)",
        "Bump ? blocks from underneath (+25 pts)",
        "Collect floating emerald coins (+10 pts)",
        "Avoid hitting pipes or bugs from the side",
      ],
      id: [
        "Injak bug dari atas (+20 poin & memantul)",
        "Sundul blok ? dari bawah (+25 poin)",
        "Kumpulkan koin emerald (+10 poin)",
        "Hindari menabrak pipa atau bug dari samping",
      ],
    },
  },
  snake: {
    title: { en: "Terminal Snake", id: "Terminal Snake" },
    summary: {
      en: "Classic grid snake with wrap-around walls — cross any edge to emerge from the opposite side.",
      id: "Game ular klasik dengan tembok tembus — lewati sisi mana pun untuk muncul dari sisi seberang.",
    },
    keys: ["↑", "↓", "←", "→"],
    keyNote: {
      en: "Also supports W A S D keys and touch D-pad on mobile.",
      id: "Mendukung tombol W A S D dan D-pad sentuh di layar mobile.",
    },
    rules: {
      en: [
        "Walls wrap around seamlessly (no wall deaths)",
        "Each target collected grows the snake (+1 pt)",
        "Avoid colliding with your own tail",
      ],
      id: [
        "Tembok atas/bawah/kiri/kanan bisa ditembus",
        "Tiap makanan menambah panjang & skor (+1 poin)",
        "Hindari menabrak badan sendiri",
      ],
    },
  },
}

const VALID_TABS: ArcadeTab[] = [
  "dispatch",
  "sap",
  "audit",
  "rpg",
  "hopper",
  "snake",
]

export function ArcadePage() {
  const { locale, t } = useLanguage()
  const [activeTab, setActiveTab] = React.useState<ArcadeTab>("dispatch")
  const copy = UI_COPY.arcadePage
  const guide = GAME_GUIDES[activeTab]

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
          {t(copy.title)}
        </h1>
        <p className="text-sm text-muted-foreground">{t(copy.subtitle)}</p>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={(value) => {
          if (VALID_TABS.includes(value as ArcadeTab)) {
            setActiveTab(value as ArcadeTab)
          }
        }}
        className="flex flex-col gap-4"
      >
        <TabsList className="h-auto w-full flex-wrap justify-start gap-1 p-1 sm:w-fit">
          <TabsTrigger value="dispatch" className="px-3 py-1.5">
            {t(copy.dispatchTab)}
          </TabsTrigger>
          <TabsTrigger value="sap" className="px-3 py-1.5">
            {t(copy.sapTab)}
          </TabsTrigger>
          <TabsTrigger value="audit" className="px-3 py-1.5">
            {t(copy.auditTab)}
          </TabsTrigger>
          <TabsTrigger value="rpg" className="px-3 py-1.5">
            {t(copy.rpgTab)}
          </TabsTrigger>
          <TabsTrigger value="hopper" className="px-3 py-1.5">
            {t(copy.hopperTab)}
          </TabsTrigger>
          <TabsTrigger value="snake" className="px-3 py-1.5">
            {t(copy.snakeTab)}
          </TabsTrigger>
        </TabsList>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Card className="lg:col-span-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gamepad2Icon className="size-4 text-brand" />
                <span>{t(guide.title)}</span>
              </CardTitle>
              {guide.isCurrentWork && (
                <CardAction>
                  <Badge
                    variant="outline"
                    className="border-brand-border bg-brand-soft text-brand"
                  >
                    {t(copy.currentWorkBadge)}
                  </Badge>
                </CardAction>
              )}
            </CardHeader>
            <CardContent>
              <TabsContent value="dispatch" className="mt-0">
                <OpsDispatch />
              </TabsContent>
              <TabsContent value="sap" className="mt-0">
                <SapPrefixSprint />
              </TabsContent>
              <TabsContent value="audit" className="mt-0">
                <AuditCatch />
              </TabsContent>
              <TabsContent value="rpg" className="mt-0">
                <PixelRpg />
              </TabsContent>
              <TabsContent value="hopper" className="mt-0">
                <BugHopper />
              </TabsContent>
              <TabsContent value="snake" className="mt-0">
                <TerminalSnake />
              </TabsContent>
            </CardContent>
          </Card>

          <Card className="h-fit lg:col-span-4">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm">
                <KeyboardIcon className="size-4 text-brand" />
                <span>{t(copy.controlsHeading)}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3.5">
              <p className="text-xs leading-relaxed text-muted-foreground">
                {t(guide.summary)}
              </p>

              <div className="flex flex-col gap-1.5">
                <KbdGroup>
                  {guide.keys.map((key) => (
                    <Kbd key={key}>{key}</Kbd>
                  ))}
                </KbdGroup>
                <p className="text-xs text-muted-foreground">
                  {t(guide.keyNote)}
                </p>
              </div>

              <Separator />

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                  <TrophyIcon className="size-3.5 text-brand" />
                  <span>{t(copy.scoringHeading)}</span>
                </div>
                <ul className="flex flex-col gap-1.5 text-xs text-muted-foreground">
                  {guide.rules[locale].map((rule) => (
                    <li key={rule} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-[5px] size-[5px] shrink-0 rounded-full bg-brand"
                      />
                      <span className="leading-snug">{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {guide.relatedCase && (
                <>
                  <Separator />
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="w-full justify-between"
                  >
                    <Link to={guide.relatedCase.path}>
                      <span>{t(guide.relatedCase.label)}</span>
                      <ArrowRightIcon data-icon="inline-end" />
                    </Link>
                  </Button>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </Tabs>
    </div>
  )
}
