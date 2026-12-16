import * as React from "react"
import {
  CheckCircle2Icon,
  RotateCcwIcon,
  ShieldAlertIcon,
  XCircleIcon,
} from "lucide-react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useLanguage } from "@/context/language-context"

type StageIndex = 0 | 1 | 2 | 3 | 4 | 5

interface CarLogEntry {
  revision: number
  stage: string
  outcome: "approved" | "rejected" | "created"
  note: string
}

const STAGES_EN = [
  "Anomaly Detected",
  "CAR Draft Submitted",
  "Tier 1 · Branch Lead",
  "Tier 2 · Ops Manager",
  "Tier 3 · Dept Head",
  "Auditor Verification",
]

const STAGES_ID = [
  "Anomali Terdeteksi",
  "Draft CAR Diajukan",
  "Tahap 1 · Kepala Cabang",
  "Tahap 2 · Manajer Ops",
  "Tahap 3 · Kepala Dept",
  "Verifikasi Auditor",
]

export function CarWorkflowSimulator() {
  const { locale } = useLanguage()
  const [stage, setStage] = React.useState<StageIndex>(2)
  const [revision, setRevision] = React.useState(1)
  const [isClosed, setIsClosed] = React.useState(false)
  const [logs, setLogs] = React.useState<CarLogEntry[]>([
    {
      revision: 1,
      stage: "ETL → CAR",
      outcome: "created",
      note: "GPS route deviation escalated into CAR Rev 1 (SLA: 5 working days).",
    },
  ])

  const stageNames = locale === "en" ? STAGES_EN : STAGES_ID

  const handleAdvance = () => {
    if (isClosed) return

    if (stage < 5) {
      const nextStage = (stage + 1) as StageIndex
      setStage(nextStage)
      setLogs((prev) => [
        {
          revision,
          stage: stageNames[stage],
          outcome: "approved",
          note:
            locale === "en"
              ? `Approved — automated DB email sent to ${stageNames[nextStage]}.`
              : `Disetujui — email otomatis dari DB terkirim ke ${stageNames[nextStage]}.`,
        },
        ...prev,
      ])
      return
    }

    setIsClosed(true)
    setLogs((prev) => [
      {
        revision,
        stage: stageNames[5],
        outcome: "approved",
        note:
          locale === "en"
            ? `Auditor verified evidence — CAR Rev ${revision} closed within SLA.`
            : `Auditor memverifikasi bukti — CAR Rev ${revision} ditutup tepat waktu.`,
      },
      ...prev,
    ])
  }

  const handleReject = () => {
    if (isClosed || stage < 2) return
    const nextRevision = revision + 1
    setRevision(nextRevision)
    setStage(1)
    setLogs((prev) => [
      {
        revision,
        stage: stageNames[stage],
        outcome: "rejected",
        note:
          locale === "en"
            ? `Rework requested — Rev ${revision} archived immutably; child record CAR Rev ${nextRevision} spawned.`
            : `Perlu revisi — Rev ${revision} diarsipkan permanen; record turunan CAR Rev ${nextRevision} otomatis dibuat.`,
      },
      ...prev,
    ])
  }

  const handleReset = () => {
    setStage(2)
    setRevision(1)
    setIsClosed(false)
    setLogs([
      {
        revision: 1,
        stage: "ETL → CAR",
        outcome: "created",
        note:
          locale === "en"
            ? "GPS route deviation escalated into CAR Rev 1 (SLA: 5 working days)."
            : "Deviasi rute GPS dieskalasi menjadi CAR Rev 1 (SLA: 5 hari kerja).",
      },
    ])
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            variant="outline"
            className="border-brand-border bg-brand-soft font-mono text-brand"
          >
            CAR Rev {revision}
          </Badge>
          <Badge variant="secondary">
            {isClosed
              ? locale === "en"
                ? "Status: Closed & Audited"
                : "Status: Selesai & Diaudit"
              : `${locale === "en" ? "Current Gate" : "Tahap Aktif"}: ${stageNames[stage]}`}
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <Button size="sm" onClick={handleAdvance} disabled={isClosed}>
            <CheckCircle2Icon data-icon="inline-start" />
            {stage === 5
              ? locale === "en"
                ? "Auditor Approve & Close"
                : "Auditor Setujui & Tutup"
              : locale === "en"
                ? "Approve Stage"
                : "Setujui Tahap"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleReject}
            disabled={isClosed || stage < 2}
          >
            <XCircleIcon data-icon="inline-start" />
            {locale === "en"
              ? `Reject → Spawn Rev ${revision + 1}`
              : `Tolak → Buat Rev ${revision + 1}`}
          </Button>
          <Button variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcwIcon data-icon="inline-start" />
            Reset
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {stageNames.map((label, idx) => {
          const isDone = isClosed || idx < stage
          const isCurrent = !isClosed && idx === stage

          return (
            <div
              key={label}
              className={cn(
                "flex flex-col gap-1 rounded-lg border p-2.5 text-xs transition-colors",
                isCurrent && "border-brand-border bg-brand-soft text-foreground",
                isDone && !isCurrent && "border-border bg-muted/40 text-foreground",
                !isDone && !isCurrent && "border-border/60 bg-card text-muted-foreground"
              )}
            >
              <span
                className={cn(
                  "font-mono text-[11px] tabular-nums",
                  isCurrent || isDone ? "text-brand" : "text-muted-foreground"
                )}
              >
                0{idx + 1}
              </span>
              <span className="leading-snug font-medium">{label}</span>
            </div>
          )
        })}
      </div>

      <Separator />

      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
          <ShieldAlertIcon className="size-3.5 text-brand" />
          <span>
            {locale === "en"
              ? "Immutable Audit Trail (Latest First)"
              : "Jejak Audit Permanen (Terbaru di Atas)"}
          </span>
        </div>
        <div className="max-h-40 divide-y divide-border overflow-y-auto rounded-lg border bg-card">
          {logs.map((entry, idx) => (
            <div
              key={idx}
              className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 text-xs"
            >
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="font-mono text-[10px]">
                  Rev {entry.revision}
                </Badge>
                <span className="font-medium text-foreground">{entry.stage}</span>
                <span className="text-muted-foreground">{entry.note}</span>
              </div>
              <Badge
                variant="outline"
                className={cn(
                  "font-mono text-[10px] uppercase",
                  entry.outcome === "approved" &&
                    "border-brand-border bg-brand-soft text-brand",
                  entry.outcome === "rejected" &&
                    "border-destructive/40 bg-destructive/10 text-destructive"
                )}
              >
                {entry.outcome}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
