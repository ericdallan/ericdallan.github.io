import * as React from "react"
import {
  CheckCircle2Icon,
  PlayIcon,
  RotateCcwIcon,
  SendIcon,
  WandSparklesIcon,
} from "lucide-react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/language-context"

interface MaterialPuzzle {
  id: string
  groupLabelEn: string
  groupLabelId: string
  requiredPrefix: "FG" | "PK" | "RM" | "SR"
  rawInput: string
  shortenedWords: string
}

const PUZZLES: MaterialPuzzle[] = [
  {
    id: "p1",
    groupLabelEn: "Finished Goods",
    groupLabelId: "Produk Jadi",
    requiredPrefix: "FG",
    rawInput: "jelly drink mango cup 250ML X 12 pcs (promo edition)",
    shortenedWords: "jelly mango cup 250ML X 12",
  },
  {
    id: "p2",
    groupLabelEn: "Packaging",
    groupLabelId: "Kemasan",
    requiredPrefix: "PK",
    rawInput: "carton box outer corrugated 40CM X 30CM X 20CM heavy duty",
    shortenedWords: "carton outer 40CM X 30CM X 20CM",
  },
  {
    id: "p3",
    groupLabelEn: "Spare Parts",
    groupLabelId: "Spare Part",
    requiredPrefix: "SR",
    rawInput: "bearing ball stainless steel 6205-2RS X 4 pcs replacement",
    shortenedWords: "bearing ss 6205-2RS X 4",
  },
  {
    id: "p4",
    groupLabelEn: "Raw Material",
    groupLabelId: "Bahan Baku",
    requiredPrefix: "RM",
    rawInput: "refined white sugar food grade sack 50KG X 10 bag",
    shortenedWords: "sugar food grade 50KG X 10",
  },
  {
    id: "p5",
    groupLabelEn: "Finished Goods",
    groupLabelId: "Produk Jadi",
    requiredPrefix: "FG",
    rawInput: "nata de coco lychee pouch 360G X 24 packs (export batch)",
    shortenedWords: "nata lychee pouch 360G X 24",
  },
  {
    id: "p6",
    groupLabelEn: "Packaging",
    groupLabelId: "Kemasan",
    requiredPrefix: "PK",
    rawInput: "lid foil sealing roll printed 120MM X 500M standard line",
    shortenedWords: "lid foil roll 120MM X 500M",
  },
]

const MAX_SAP_CHARS = 40
const ROUND_SECONDS = 45
const BEST_SAP_KEY = "ed_sap_sprint_best"

function readBestSap(): number {
  try {
    const raw = window.localStorage.getItem(BEST_SAP_KEY)
    const parsed = raw ? Number.parseInt(raw, 10) : 0
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0
  } catch {
    return 0
  }
}

function buildPreview(
  puzzle: MaterialPuzzle,
  opts: {
    hasPrefix: boolean
    trimmed: boolean
    uppercased: boolean
    normalizedX: boolean
  }
): string {
  let text = opts.trimmed ? puzzle.shortenedWords : puzzle.rawInput
  if (opts.hasPrefix) {
    text = `${puzzle.requiredPrefix} ${text}`
  }
  if (opts.uppercased) {
    text = text.toUpperCase()
  }
  if (opts.normalizedX) {
    text = text.replace(/\s*[xX]\s*(?=\d)/g, "x")
  }
  return text.trim()
}

export function SapPrefixSprint() {
  const { locale } = useLanguage()
  const [running, setRunning] = React.useState(false)
  const [timeLeft, setTimeLeft] = React.useState(ROUND_SECONDS)
  const [score, setScore] = React.useState(0)
  const [committedCount, setCommittedCount] = React.useState(0)
  const [best, setBest] = React.useState<number>(readBestSap)
  const [index, setIndex] = React.useState(0)

  const [hasPrefix, setHasPrefix] = React.useState(false)
  const [trimmed, setTrimmed] = React.useState(false)
  const [uppercased, setUppercased] = React.useState(false)
  const [normalizedX, setNormalizedX] = React.useState(false)

  const puzzle = PUZZLES[index % PUZZLES.length]
  const preview = buildPreview(puzzle, {
    hasPrefix,
    trimmed,
    uppercased,
    normalizedX,
  })

  const lengthOk = preview.length <= MAX_SAP_CHARS
  const prefixOk = hasPrefix
  const formatOk = uppercased && normalizedX
  const canCommit = running && lengthOk && prefixOk && formatOk

  const resetTransforms = () => {
    setHasPrefix(false)
    setTrimmed(false)
    setUppercased(false)
    setNormalizedX(false)
  }

  const startRound = () => {
    setScore(0)
    setCommittedCount(0)
    setTimeLeft(ROUND_SECONDS)
    setIndex(0)
    resetTransforms()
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

  const handleCommit = React.useCallback(() => {
    if (!canCommit) {
      return
    }
    setCommittedCount((n) => n + 1)
    setScore((prev) => {
      const next = prev + 20
      setBest((prevBest) => {
        if (next > prevBest) {
          try {
            window.localStorage.setItem(BEST_SAP_KEY, String(next))
          } catch {
            // Ignore storage errors
          }
          return next
        }
        return prevBest
      })
      return next
    })
    setIndex((prev) => prev + 1)
    resetTransforms()
  }, [canCommit])

  React.useEffect(() => {
    if (!running) {
      return undefined
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Enter" && canCommit) {
        event.preventDefault()
        handleCommit()
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [running, canCommit, handleCommit])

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
            {locale === "en" ? "Committed" : "Tersimpan"}: {committedCount}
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
              ? "Start 45s Sprint"
              : "Mulai Sprint 45 dtk"}
        </Button>
      </div>

      <div className="flex flex-col gap-3 rounded-lg border bg-background p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge variant="secondary">
              {locale === "en" ? puzzle.groupLabelEn : puzzle.groupLabelId}
            </Badge>
            <span className="text-xs text-muted-foreground">
              {locale === "en" ? "Required prefix:" : "Prefix wajib:"}{" "}
              <span className="font-mono font-semibold text-brand">
                {puzzle.requiredPrefix}
              </span>
            </span>
          </div>
          <span
            className={cn(
              "font-mono text-xs font-semibold tabular-nums",
              lengthOk ? "text-brand" : "text-destructive"
            )}
          >
            {preview.length} / {MAX_SAP_CHARS}{" "}
            {locale === "en" ? "chars" : "karakter"}
          </span>
        </div>

        <div
          className={cn(
            "rounded-md border px-3 py-2.5 font-mono text-xs break-all transition-colors",
            canCommit
              ? "border-brand-border bg-brand-soft text-foreground"
              : "border-border bg-muted/40 text-foreground"
          )}
        >
          {preview}
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant={hasPrefix ? "default" : "outline"}
            size="xs"
            disabled={!running}
            onClick={() => setHasPrefix((v) => !v)}
          >
            <WandSparklesIcon data-icon="inline-start" />
            {locale === "en"
              ? `Add ${puzzle.requiredPrefix} Prefix`
              : `Tambah Prefix ${puzzle.requiredPrefix}`}
          </Button>
          <Button
            type="button"
            variant={uppercased ? "default" : "outline"}
            size="xs"
            disabled={!running}
            onClick={() => setUppercased((v) => !v)}
          >
            UPPERCASE
          </Button>
          <Button
            type="button"
            variant={normalizedX ? "default" : "outline"}
            size="xs"
            disabled={!running}
            onClick={() => setNormalizedX((v) => !v)}
          >
            {locale === "en" ? "Normalize X → x" : "Normalisasi X → x"}
          </Button>
          <Button
            type="button"
            variant={trimmed ? "default" : "outline"}
            size="xs"
            disabled={!running}
            onClick={() => setTrimmed((v) => !v)}
          >
            {locale === "en" ? "Drop Filler Words" : "Ringkas Kata"}
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-2.5">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span
              className={cn(
                "inline-flex items-center gap-1",
                prefixOk ? "text-brand" : "text-muted-foreground"
              )}
            >
              <CheckCircle2Icon className="size-3.5" />
              Prefix
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1",
                formatOk ? "text-brand" : "text-muted-foreground"
              )}
            >
              <CheckCircle2Icon className="size-3.5" />
              UPPER + x
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1",
                lengthOk ? "text-brand" : "text-destructive"
              )}
            >
              <CheckCircle2Icon className="size-3.5" />
              ≤ 40 chars
            </span>
          </div>

          <Button size="sm" onClick={handleCommit} disabled={!canCommit}>
            <SendIcon data-icon="inline-start" />
            {locale === "en" ? "Commit to ERP (+20)" : "Simpan ke ERP (+20)"}
          </Button>
        </div>

        {!running && (
          <div className="rounded-md bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
            {timeLeft === 0
              ? locale === "en"
                ? `Sprint finished! Standardized ${committedCount} ERP materials (${score} pts).`
                : `Sprint selesai! Berhasil menstandardisasi ${committedCount} material ERP (${score} poin).`
              : locale === "en"
                ? "Inspired by E3 (SAP Naming Governance): clean messy material names so every rule passes under 40 chars."
                : "Terinspirasi dari E3 (Standardisasi Nama SAP): rapikan nama material mentah agar lolos semua aturan di bawah 40 karakter."}
          </div>
        )}
      </div>
    </div>
  )
}
