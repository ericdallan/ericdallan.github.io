import * as React from "react"
import {
  AlertTriangleIcon,
  CheckCircle2Icon,
  LockIcon,
  LockOpenIcon,
  PlayIcon,
  RotateCcwIcon,
} from "lucide-react"
import { cn } from "cn"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useLanguage } from "@/context/language-context"

type SyncMode = "locked" | "unlocked"

interface TimelineEvent {
  id: string
  timeMs: string
  worker: "POS-A" | "POS-B"
  actionEn: string
  actionId: string
  status: "ok" | "wait" | "error"
}

const UNLOCKED_EVENTS: TimelineEvent[] = [
  {
    id: "u1",
    timeMs: "00ms",
    worker: "POS-A",
    actionEn: "Reads SKU stock = 10, next voucher = JV-1042",
    actionId: "Baca stok SKU = 10, nomor voucher = JV-1042",
    status: "ok",
  },
  {
    id: "u2",
    timeMs: "04ms",
    worker: "POS-B",
    actionEn: "Concurrent read: stock = 10 (stale!), voucher = JV-1042",
    actionId: "Baca bersamaan: stok = 10 (basi!), voucher = JV-1042",
    status: "error",
  },
  {
    id: "u3",
    timeMs: "18ms",
    worker: "POS-A",
    actionEn: "Writes stock = 9 (-1), inserts JV-1042 (Rp 150,000)",
    actionId: "Tulis stok = 9 (-1), simpan JV-1042 (Rp 150.000)",
    status: "ok",
  },
  {
    id: "u4",
    timeMs: "22ms",
    worker: "POS-B",
    actionEn: "Overwrites stock = 8 (-2 lost POS-A!), collides on JV-1042",
    actionId: "Timpa stok = 8 (pengurangan POS-A hilang!), bentrok JV-1042",
    status: "error",
  },
]

const LOCKED_EVENTS: TimelineEvent[] = [
  {
    id: "l1",
    timeMs: "00ms",
    worker: "POS-A",
    actionEn: "BEGIN TX → SELECT ... FOR UPDATE acquires row lock (stock = 10)",
    actionId: "BEGIN TX → SELECT ... FOR UPDATE kunci baris (stok = 10)",
    status: "ok",
  },
  {
    id: "l2",
    timeMs: "04ms",
    worker: "POS-B",
    actionEn: "Queued waiting on row lock — zero dirty read allowed",
    actionId: "Antre menunggu lock dilepas — tidak ada dirty read",
    status: "wait",
  },
  {
    id: "l3",
    timeMs: "19ms",
    worker: "POS-A",
    actionEn: "Commits stock = 9 & balanced JV-1042 (Dr/Cr Rp 150,000), releases lock",
    actionId: "Commit stok = 9 & jurnal JV-1042 seimbang (Rp 150.000), lepas lock",
    status: "ok",
  },
  {
    id: "l4",
    timeMs: "26ms",
    worker: "POS-B",
    actionEn: "Acquires lock (stock = 9), commits stock = 7 & JV-1043 (Rp 200,000)",
    actionId: "Ambil lock (stok = 9), commit stok = 7 & JV-1043 (Rp 200.000)",
    status: "ok",
  },
]

export function PosSyncSimulator() {
  const { locale } = useLanguage()
  const [mode, setMode] = React.useState<SyncMode>("locked")
  const [visibleSteps, setVisibleSteps] = React.useState<number>(4)
  const [isRunning, setIsRunning] = React.useState(false)
  const timersRef = React.useRef<number[]>([])

  const events = mode === "locked" ? LOCKED_EVENTS : UNLOCKED_EVENTS

  const clearTimers = React.useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }, [])

  React.useEffect(() => () => clearTimers(), [clearTimers])

  const runSimulation = (targetMode: SyncMode = mode) => {
    clearTimers()
    setIsRunning(true)
    setVisibleSteps(0)

    const targetEvents =
      targetMode === "locked" ? LOCKED_EVENTS : UNLOCKED_EVENTS

    targetEvents.forEach((_, idx) => {
      const timerId = window.setTimeout(() => {
        setVisibleSteps(idx + 1)
        if (idx === targetEvents.length - 1) {
          setIsRunning(false)
        }
      }, (idx + 1) * 320)
      timersRef.current.push(timerId)
    })
  }

  const handleModeChange = (value: string) => {
    if (value !== "locked" && value !== "unlocked") {
      return
    }
    setMode(value)
    runSimulation(value)
  }

  const completed = visibleSteps === events.length
  const isSafe = mode === "locked"

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          spacing={0}
          value={mode}
          onValueChange={handleModeChange}
        >
          <ToggleGroupItem value="locked" className="gap-1.5 px-3 text-xs">
            <LockIcon />
            {locale === "en"
              ? "Pessimistic Lock (My Solution)"
              : "Pessimistic Lock (Solusi Saya)"}
          </ToggleGroupItem>
          <ToggleGroupItem value="unlocked" className="gap-1.5 px-3 text-xs">
            <LockOpenIcon />
            {locale === "en"
              ? "No Lock (Race Condition)"
              : "Tanpa Lock (Race Condition)"}
          </ToggleGroupItem>
        </ToggleGroup>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            onClick={() => runSimulation(mode)}
            disabled={isRunning}
          >
            <PlayIcon data-icon="inline-start" />
            {locale === "en" ? "Replay 2 Concurrent Sales" : "Ulangi 2 Transaksi Bersamaan"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              clearTimers()
              setIsRunning(false)
              setVisibleSteps(0)
            }}
          >
            <RotateCcwIcon data-icon="inline-start" />
            Reset
          </Button>
        </div>
      </div>

      <div className="rounded-lg border bg-muted/30 p-3 text-xs text-muted-foreground">
        <span className="font-medium text-foreground">
          {locale === "en" ? "Scenario:" : "Skenario:"}
        </span>{" "}
        {locale === "en"
          ? "Initial SKU stock = 10. POS-A sells 1 unit (Rp 150,000) and POS-B sells 2 units (Rp 200,000) within 4ms of each other. Expected final stock = 7, Journals = 2 balanced entries (Rp 350,000)."
          : "Stok awal SKU = 10. POS-A menjual 1 unit (Rp 150.000) dan POS-B menjual 2 unit (Rp 200.000) dalam selisih 4ms. Target akhir: stok = 7, Jurnal = 2 entri seimbang (Rp 350.000)."}
      </div>

      <div className="divide-y divide-border overflow-hidden rounded-lg border bg-card">
        {events.map((ev, index) => {
          const isVisible = index < visibleSteps
          return (
            <div
              key={ev.id}
              className={cn(
                "flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs transition-opacity duration-200",
                isVisible ? "opacity-100" : "opacity-25"
              )}
            >
              <div className="flex items-center gap-2.5">
                <span className="w-10 shrink-0 font-mono text-muted-foreground tabular-nums">
                  {ev.timeMs}
                </span>
                <Badge
                  variant="outline"
                  className={cn(
                    "font-mono text-[11px]",
                    ev.worker === "POS-A"
                      ? "border-brand-border bg-brand-soft text-brand"
                      : undefined
                  )}
                >
                  {ev.worker}
                </Badge>
                <span className="text-foreground">
                  {locale === "en" ? ev.actionEn : ev.actionId}
                </span>
              </div>
              <Badge
                variant="outline"
                className={cn(
                  "shrink-0 font-mono text-[10px] uppercase",
                  ev.status === "ok" &&
                    "border-brand-border bg-brand-soft text-brand",
                  ev.status === "error" &&
                    "border-destructive/40 bg-destructive/10 text-destructive"
                )}
              >
                {ev.status === "ok"
                  ? "OK"
                  : ev.status === "wait"
                    ? "QUEUED"
                    : "CONFLICT"}
              </Badge>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-3 divide-x divide-border overflow-hidden rounded-lg border bg-card">
        <div className="flex flex-col gap-0.5 px-3.5 py-2.5">
          <span className="text-xs text-muted-foreground">
            {locale === "en" ? "Final Stock (Expected 7)" : "Stok Akhir (Target 7)"}
          </span>
          <span
            className={cn(
              "font-mono text-lg font-semibold tabular-nums",
              !completed
                ? "text-muted-foreground"
                : isSafe
                  ? "text-brand"
                  : "text-destructive"
            )}
          >
            {!completed ? "—" : isSafe ? "7" : "8 (Error)"}
          </span>
        </div>
        <div className="flex flex-col gap-0.5 px-3.5 py-2.5">
          <span className="text-xs text-muted-foreground">
            {locale === "en" ? "Ledger Journals" : "Jurnal Akuntansi"}
          </span>
          <span
            className={cn(
              "font-mono text-lg font-semibold tabular-nums",
              !completed
                ? "text-muted-foreground"
                : isSafe
                  ? "text-brand"
                  : "text-destructive"
            )}
          >
            {!completed ? "—" : isSafe ? "2 / 2 Balanced" : "1 Collision"}
          </span>
        </div>
        <div className="flex flex-col gap-0.5 px-3.5 py-2.5">
          <span className="text-xs text-muted-foreground">
            {locale === "en" ? "Discrepancy" : "Selisih Data"}
          </span>
          <span
            className={cn(
              "font-mono text-lg font-semibold tabular-nums",
              !completed
                ? "text-muted-foreground"
                : isSafe
                  ? "text-brand"
                  : "text-destructive"
            )}
          >
            {!completed ? "—" : isSafe ? "Rp 0" : "Rp 150,000"}
          </span>
        </div>
      </div>

      {completed && (
        <>
          <Separator />
          <Alert>
            {isSafe ? (
              <CheckCircle2Icon className="text-brand" />
            ) : (
              <AlertTriangleIcon className="text-destructive" />
            )}
            <AlertTitle className="text-xs font-semibold">
              {isSafe
                ? locale === "en"
                  ? "Atomic Sync Guaranteed — Zero Discrepancy"
                  : "Sinkronisasi Atomik Terjaga — Nol Selisih"
                : locale === "en"
                  ? "Race Condition Detected — Lost Stock & Duplicate Voucher"
                  : "Race Condition Terjadi — Stok Hilang & Voucher Bentrok"}
            </AlertTitle>
            <AlertDescription className="text-xs">
              {isSafe
                ? locale === "en"
                  ? "Database row locking serializes competing checkouts inside an atomic transaction, rolling back cleanly if any double-entry leg fails."
                  : "Row locking database mengantrekan transaksi bersamaan dalam satu transaksi atomik dan melakukan rollback otomatis jika salah satu entri jurnal gagal."
                : locale === "en"
                  ? "Without row locking, both cashiers read the same stock snapshot and voucher sequence simultaneously — causing inventory drift before month-end closing."
                  : "Tanpa row locking, kedua kasir membaca stok dan nomor voucher yang sama persis — menyebabkan selisih stok dan laporan keuangan saat tutup buku."}
            </AlertDescription>
          </Alert>
        </>
      )}
    </div>
  )
}
