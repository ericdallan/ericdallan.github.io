import * as React from "react"
import {
  CheckCircle2Icon,
  FlagIcon,
  PlayIcon,
  RotateCcwIcon,
} from "lucide-react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/language-context"

interface JournalTicket {
  id: string
  voucher: string
  account: string
  debit: number
  credit: number
  isAnomalous: boolean
  reasonEn: string
  reasonId: string
}

const ACCOUNTS = [
  "Cash / Sales Revenue",
  "Inventory / Accounts Payable",
  "QRIS Settlement / POS Sales",
  "COGS / Warehouse Stock",
  "AR Invoice / Freight Revenue",
]

const ROUND_SECONDS = 30
const BEST_AUDIT_KEY = "ed_audit_best"

function formatIdr(amount: number): string {
  return `Rp ${amount.toLocaleString("en-US")}`
}

function generateTicket(seq: number): JournalTicket {
  const base = (Math.floor(Math.random() * 18) + 2) * 25000
  const isAnomalous = Math.random() < 0.48
  const drift = (Math.floor(Math.random() * 3) + 1) * 15000
  const account = ACCOUNTS[seq % ACCOUNTS.length]

  return {
    id: `t-${seq}-${Math.random().toString(36).slice(2, 6)}`,
    voucher: `JV-${2040 + seq}`,
    account,
    debit: base,
    credit: isAnomalous ? base + drift : base,
    isAnomalous,
    reasonEn: isAnomalous
      ? "Unbalanced double-entry (Debit ≠ Credit)"
      : "Balanced double-entry (Debit = Credit)",
    reasonId: isAnomalous
      ? "Jurnal tidak seimbang (Debit ≠ Kredit)"
      : "Jurnal seimbang (Debit = Kredit)",
  }
}

function readBestAudit(): number {
  try {
    const raw = window.localStorage.getItem(BEST_AUDIT_KEY)
    const parsed = raw ? Number.parseInt(raw, 10) : 0
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
  } catch {
    return 0
  }
}

export function AuditCatch() {
  const { locale } = useLanguage()
  const [running, setRunning] = React.useState(false)
  const [timeLeft, setTimeLeft] = React.useState(ROUND_SECONDS)
  const [score, setScore] = React.useState(0)
  const [streak, setStreak] = React.useState(0)
  const [best, setBest] = React.useState<number>(readBestAudit)
  const [seq, setSeq] = React.useState(1)
  const [ticket, setTicket] = React.useState<JournalTicket>(() =>
    generateTicket(1)
  )
  const [feedback, setFeedback] = React.useState<"correct" | "wrong" | null>(
    null
  )

  const startRound = () => {
    setScore(0)
    setStreak(0)
    setTimeLeft(ROUND_SECONDS)
    setSeq(1)
    setTicket(generateTicket(1))
    setFeedback(null)
    setRunning(true)
  }

  React.useEffect(() => {
    if (!running) {
      return undefined
    }
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => window.clearInterval(timer)
  }, [running])

  const handleDecision = (flaggedAsAnomaly: boolean) => {
    if (!running) {
      return
    }
    const isCorrect = flaggedAsAnomaly === ticket.isAnomalous
    setFeedback(isCorrect ? "correct" : "wrong")

    if (isCorrect) {
      setStreak((prev) => prev + 1)
      setScore((prev) => {
        const next = prev + 10
        if (next > best) {
          setBest(next)
          try {
            window.localStorage.setItem(BEST_AUDIT_KEY, String(next))
          } catch {
            // Ignore storage errors
          }
        }
        return next
      })
    } else {
      setStreak(0)
      setScore((prev) => Math.max(0, prev - 5))
    }

    const nextSeq = seq + 1
    setSeq(nextSeq)
    setTicket(generateTicket(nextSeq))
  }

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
              ? "Start 30s Audit"
              : "Mulai Audit 30 dtk"}
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        {locale === "en"
          ? "Approve balanced double-entry journals (Debit = Credit) and flag mismatched entries before month-end close."
          : "Setujui jurnal yang seimbang (Debit = Kredit) dan tandai entri yang selisih sebelum tutup buku."}
      </p>

      <div
        className={cn(
          "flex flex-col gap-3 rounded-lg border bg-card p-4 transition-colors",
          feedback === "correct" && "border-brand-border",
          feedback === "wrong" && "border-destructive/50"
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold text-brand">
            {ticket.voucher}
          </span>
          <span className="text-xs text-muted-foreground">{ticket.account}</span>
        </div>

        <div className="grid grid-cols-2 divide-x divide-border rounded-md border bg-muted/30">
          <div className="flex flex-col gap-0.5 px-3 py-2">
            <span className="text-[11px] text-muted-foreground">Debit</span>
            <span className="font-mono text-sm font-semibold text-foreground tabular-nums">
              {formatIdr(ticket.debit)}
            </span>
          </div>
          <div className="flex flex-col gap-0.5 px-3 py-2">
            <span className="text-[11px] text-muted-foreground">Credit</span>
            <span className="font-mono text-sm font-semibold text-foreground tabular-nums">
              {formatIdr(ticket.credit)}
            </span>
          </div>
        </div>

        {running ? (
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              onClick={() => handleDecision(false)}
              className="border-brand-border hover:bg-brand-soft hover:text-brand"
            >
              <CheckCircle2Icon data-icon="inline-start" />
              {locale === "en" ? "Approve (Balanced)" : "Setujui (Seimbang)"}
            </Button>
            <Button
              variant="outline"
              onClick={() => handleDecision(true)}
              className="hover:border-destructive/50 hover:bg-destructive/10 hover:text-destructive"
            >
              <FlagIcon data-icon="inline-start" />
              {locale === "en" ? "Flag Mismatch" : "Tandai Selisih"}
            </Button>
          </div>
        ) : (
          <div className="flex items-center justify-between rounded-md bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
            <span>
              {timeLeft === 0
                ? locale === "en"
                  ? `Audit closed! Final score: ${score} pts.`
                  : `Audit selesai! Skor akhir: ${score} poin.`
                : locale === "en"
                  ? "Press Start to triage live POS journal entries."
                  : "Klik Mulai untuk memeriksa jurnal POS secara langsung."}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
