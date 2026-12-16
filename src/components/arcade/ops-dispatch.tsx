import * as React from "react"
import {
  DatabaseIcon,
  MapPinIcon,
  PlayIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
  Trash2Icon,
} from "lucide-react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { useLanguage } from "@/context/language-context"

type QueueTarget = "logistics" | "sap" | "sop" | "spam"

interface DispatchEvent {
  source: "GPS ETL" | "ERP" | "SOP Portal" | "IMAP"
  titleEn: string
  titleId: string
  detailEn: string
  detailId: string
  target: QueueTarget
}

const EVENT_POOL: DispatchEvent[] = [
  {
    source: "GPS ETL",
    titleEn: "Unplanned 2.8 km Route Deviation",
    titleId: "Deviasi Rute Tidak Terjadwal 2,8 km",
    detailEn: "Regional fleet delivery stopped outside assigned outlet geofence.",
    detailId: "Armada pengiriman berhenti di luar geofence outlet tujuan.",
    target: "logistics",
  },
  {
    source: "GPS ETL",
    titleEn: "Telemetry Device Disconnect (>30m)",
    titleId: "Perangkat GPS Terputus (>30 menit)",
    detailEn: "5-minute scheduler sweep detected silent vehicle tracker during active trip.",
    detailId: "Scheduler 5 menit mendeteksi tracker kendaraan mati saat perjalanan aktif.",
    target: "logistics",
  },
  {
    source: "GPS ETL",
    titleEn: "CAR Revision Rejected by Auditor",
    titleId: "Revisi CAR Ditolak Auditor",
    detailEn: "Branch evidence incomplete — spawn Rev 2 and reopen Tier 1 approval.",
    detailId: "Bukti cabang belum lengkap — buat Rev 2 dan buka ulang approval Tahap 1.",
    target: "logistics",
  },
  {
    source: "ERP",
    titleEn: "Material Name Exceeds 40-Char Limit",
    titleId: "Nama Material Lewati Batas 40 Karakter",
    detailEn: "New finished product description is 48 chars — needs standard prefix cleanup.",
    detailId: "Deskripsi produk jadi baru 48 karakter — perlu standardisasi prefix.",
    target: "sap",
  },
  {
    source: "ERP",
    titleEn: "Multi-Plant Packaging Spec Update",
    titleId: "Update Spesifikasi Kemasan Multi-Plant",
    detailEn: "Packaging group requires normalized uppercase units across 2 plants.",
    detailId: "Grup kemasan butuh normalisasi satuan huruf kapital di 2 plant.",
    target: "sap",
  },
  {
    source: "ERP",
    titleEn: "Spare Part Prefix Standardization",
    titleId: "Standardisasi Prefix Spare Part",
    detailEn: "Engineering submitted 14 new machine parts for ERP master data export.",
    detailId: "Tim engineering mengajukan 14 part mesin baru untuk export master ERP.",
    target: "sap",
  },
  {
    source: "SOP Portal",
    titleEn: "Signed PDF Access Request",
    titleId: "Permintaan Akses PDF Ber-Watermark",
    detailEn: "Department user requested view-only signed URL for revised SOP v2.1.",
    detailId: "User departemen meminta akses baca signed URL untuk SOP revisi v2.1.",
    target: "sop",
  },
  {
    source: "SOP Portal",
    titleEn: "Audit Finding Updated — DVAC Refresh",
    titleId: "Temuan Audit Diperbarui — Refresh DVAC",
    detailEn: "Non-auditor access watermark expired; requires fresh approval gate.",
    detailId: "Watermark akses non-auditor kedaluwarsa; perlu persetujuan ulang.",
    target: "sop",
  },
  {
    source: "SOP Portal",
    titleEn: "SOP Revision Pending Manager Sign-Off",
    titleId: "Revisi SOP Menunggu Approval Manajer",
    detailEn: "Draft uploaded by admin — route to department manager verification.",
    detailId: "Draft diunggah admin — teruskan ke verifikasi manajer departemen.",
    target: "sop",
  },
  {
    source: "IMAP",
    titleEn: "Bulk Promotional Newsletter",
    titleId: "Email Promosi Massal",
    detailEn: "Automated vendor blast matched spam filter keywords in support inbox.",
    detailId: "Email promosi otomatis cocok dengan kata kunci filter spam di inbox.",
    target: "spam",
  },
  {
    source: "IMAP",
    titleEn: "Out-of-Office Auto-Reply Loop",
    titleId: "Loop Balasan Otomatis Out-of-Office",
    detailEn: "Daemon responder replied to ticket notification — drop before ticket creation.",
    detailId: "Responder otomatis membalas notifikasi tiket — buang sebelum jadi tiket.",
    target: "spam",
  },
  {
    source: "IMAP",
    titleEn: "Undeliverable Mailer-Daemon Bounce",
    titleId: "Bounce Mailer-Daemon Gagal Kirim",
    detailEn: "Invalid external recipient bounce — archive out of CS queue.",
    detailId: "Email bounce alamat tidak valid — singkirkan dari antrean CS.",
    target: "spam",
  },
]

const ROUTES: {
  id: QueueTarget
  keyHint: string
  labelEn: string
  labelId: string
  icon: typeof MapPinIcon
}[] = [
  {
    id: "logistics",
    keyHint: "1",
    labelEn: "Logistics / CAR",
    labelId: "Logistik / CAR",
    icon: MapPinIcon,
  },
  {
    id: "sap",
    keyHint: "2",
    labelEn: "SAP Master",
    labelId: "Master SAP",
    icon: DatabaseIcon,
  },
  {
    id: "sop",
    keyHint: "3",
    labelEn: "SOP / Audit",
    labelId: "SOP / Audit",
    icon: ShieldCheckIcon,
  },
  {
    id: "spam",
    keyHint: "4",
    labelEn: "Spam / Drop",
    labelId: "Spam / Buang",
    icon: Trash2Icon,
  },
]

const ROUND_SECONDS = 35
const SLA_MS = 5000
const BEST_DISPATCH_KEY = "ed_dispatch_best"

function readBestDispatch(): number {
  try {
    const raw = window.localStorage.getItem(BEST_DISPATCH_KEY)
    const parsed = raw ? Number.parseInt(raw, 10) : 0
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
  } catch {
    return 0
  }
}

function pickRandomEvent(excludeTitle?: string): DispatchEvent {
  const candidates = EVENT_POOL.filter((item) => item.titleEn !== excludeTitle)
  return candidates[Math.floor(Math.random() * candidates.length)] ?? EVENT_POOL[0]
}

export function OpsDispatch() {
  const { locale } = useLanguage()
  const [running, setRunning] = React.useState(false)
  const [timeLeft, setTimeLeft] = React.useState(ROUND_SECONDS)
  const [slaPct, setSlaPct] = React.useState(100)
  const [score, setScore] = React.useState(0)
  const [streak, setStreak] = React.useState(0)
  const [handled, setHandled] = React.useState(0)
  const [onTimeCount, setOnTimeCount] = React.useState(0)
  const [best, setBest] = React.useState<number>(readBestDispatch)
  const [current, setCurrent] = React.useState<DispatchEvent>(() =>
    pickRandomEvent()
  )
  const [feedback, setFeedback] = React.useState<"ok" | "miss" | null>(null)

  const slaStartRef = React.useRef<number>(0)

  const persistBest = React.useCallback((nextScore: number) => {
    setBest((prev) => {
      if (nextScore > prev) {
        try {
          window.localStorage.setItem(BEST_DISPATCH_KEY, String(nextScore))
        } catch {
          // Ignore storage errors
        }
        return nextScore
      }
      return prev
    })
  }, [])

  const advanceTicket = React.useCallback((prevTitle?: string) => {
    setCurrent(pickRandomEvent(prevTitle))
    slaStartRef.current = performance.now()
    setSlaPct(100)
  }, [])

  const startRound = React.useCallback(() => {
    setScore(0)
    setStreak(0)
    setHandled(0)
    setOnTimeCount(0)
    setTimeLeft(ROUND_SECONDS)
    setFeedback(null)
    advanceTicket()
    setRunning(true)
  }, [advanceTicket])

  const handleRoute = React.useCallback(
    (choice: QueueTarget) => {
      if (!running) {
        return
      }
      const correct = choice === current.target
      setHandled((n) => n + 1)

      if (correct) {
        setFeedback("ok")
        setOnTimeCount((n) => n + 1)
        setStreak((prevStreak) => {
          const nextStreak = prevStreak + 1
          const bonus = nextStreak >= 4 ? 5 : 0
          setScore((prevScore) => {
            const nextScore = prevScore + 15 + bonus
            persistBest(nextScore)
            return nextScore
          })
          return nextStreak
        })
      } else {
        setFeedback("miss")
        setStreak(0)
        setScore((prev) => Math.max(0, prev - 5))
      }

      advanceTicket(current.titleEn)
    },
    [running, current, advanceTicket, persistBest]
  )

  React.useEffect(() => {
    if (!running) {
      return undefined
    }

    const countdown = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    const slaTick = window.setInterval(() => {
      const elapsed = performance.now() - slaStartRef.current
      const remaining = Math.max(0, 100 - (elapsed / SLA_MS) * 100)
      setSlaPct(remaining)

      if (elapsed >= SLA_MS) {
        setFeedback("miss")
        setHandled((n) => n + 1)
        setStreak(0)
        setScore((prev) => Math.max(0, prev - 5))
        advanceTicket()
      }
    }, 80)

    return () => {
      window.clearInterval(countdown)
      window.clearInterval(slaTick)
    }
  }, [running, advanceTicket])

  React.useEffect(() => {
    if (!running) {
      return undefined
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      const idx = ["1", "2", "3", "4"].indexOf(event.key)
      if (idx >= 0) {
        event.preventDefault()
        handleRoute(ROUTES[idx].id)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [running, handleRoute])

  const slaRate = handled > 0 ? Math.round((onTimeCount / handled) * 100) : 100

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className="border-brand-border bg-brand-soft font-mono text-brand tabular-nums"
          >
            {locale === "en" ? "Score" : "Skor"}: {score}
          </Badge>
          <Badge variant="secondary" className="font-mono tabular-nums">
            {timeLeft}s
          </Badge>
          <Badge variant="outline" className="font-mono tabular-nums">
            SLA {slaRate}%
          </Badge>
          <Badge variant="outline" className="font-mono tabular-nums">
            {locale === "en" ? "Streak" : "Beruntun"}: {streak}
          </Badge>
          <Badge variant="outline" className="font-mono tabular-nums">
            {locale === "en" ? "Best" : "Terbaik"}: {best}
          </Badge>
        </div>

        <Button size="sm" onClick={startRound}>
          {running ? (
            <RotateCcwIcon data-icon="inline-start" />
          ) : (
            <PlayIcon data-icon="inline-start" />
          )}
          {running
            ? locale === "en"
              ? "Restart"
              : "Ulang"
            : locale === "en"
              ? "Start Dispatch"
              : "Mulai Dispatch"}
        </Button>
      </div>

      <div
        className={cn(
          "flex flex-col gap-3 rounded-lg border bg-background p-4 transition-colors",
          feedback === "ok" && "border-brand-border",
          feedback === "miss" && "border-destructive/50"
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <Badge
            variant="outline"
            className="border-brand-border bg-brand-soft font-mono text-[11px] text-brand"
          >
            {current.source}
          </Badge>
          <span className="font-mono text-xs text-muted-foreground tabular-nums">
            {locale === "en" ? "Ticket SLA" : "Batas SLA"}
          </span>
        </div>

        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div
            className={cn(
              "h-full transition-all duration-75",
              slaPct > 35 ? "bg-brand" : "bg-destructive"
            )}
            style={{ width: `${running ? slaPct : 100}%` }}
          />
        </div>

        <div className="flex flex-col gap-1">
          <h3 className="text-sm font-semibold text-foreground">
            {locale === "en" ? current.titleEn : current.titleId}
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {locale === "en" ? current.detailEn : current.detailId}
          </p>
        </div>

        {running ? (
          <div className="grid grid-cols-2 gap-2 pt-1">
            {ROUTES.map((route) => {
              const Icon = route.icon
              return (
                <Button
                  key={route.id}
                  variant="outline"
                  size="sm"
                  onClick={() => handleRoute(route.id)}
                  className="justify-between hover:border-brand-border hover:bg-brand-soft hover:text-brand"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Icon className="size-3.5" />
                    <span>{locale === "en" ? route.labelEn : route.labelId}</span>
                  </span>
                  <Kbd className="hidden sm:inline-flex">{route.keyHint}</Kbd>
                </Button>
              )
            })}
          </div>
        ) : (
          <div className="rounded-md bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
            {timeLeft === 0
              ? locale === "en"
                ? `Shift complete! Score: ${score} pts · SLA On-Time: ${slaRate}% (${onTimeCount}/${handled}).`
                : `Shift selesai! Skor: ${score} poin · SLA Tepat Waktu: ${slaRate}% (${onTimeCount}/${handled}).`
              : locale === "en"
                ? "Route incoming GPS anomalies, ERP requests, SOP events, and IMAP spam before each 5s SLA expires."
                : "Arahkan anomali GPS, permintaan ERP, akses SOP, dan spam IMAP ke pipeline yang tepat sebelum SLA 5 detik habis."}
          </div>
        )}
      </div>
    </div>
  )
}
