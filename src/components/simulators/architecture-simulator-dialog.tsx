import { PlayIcon } from "lucide-react"

import { CarWorkflowSimulator } from "@/components/simulators/car-workflow-simulator"
import { PosSyncSimulator } from "@/components/simulators/pos-sync-simulator"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useLanguage } from "@/context/language-context"
import { UI_COPY } from "@/data/profile"

type SupportedSimulatorSlug = "sync" | "logistics"

const SIMULATOR_META: Record<
  SupportedSimulatorSlug,
  {
    titleEn: string
    titleId: string
    descEn: string
    descId: string
  }
> = {
  sync: {
    titleEn: "POS → Accounting Sync & Pessimistic Lock Simulator",
    titleId: "Simulasi Sinkronisasi POS → Akuntansi & Pessimistic Lock",
    descEn:
      "Compare concurrent POS checkouts with and without database row locking to inspect how double-entry integrity is preserved.",
    descId:
      "Bandingkan dua transaksi POS bersamaan dengan dan tanpa row locking database untuk melihat bagaimana keseimbangan jurnal dijaga.",
  },
  logistics: {
    titleEn: "3-Tier CAR Compliance & Revision State Machine",
    titleId: "Simulasi State Machine CAR 3 Tingkat & Loop Revisi",
    descEn:
      "Step through sequential management approvals and trigger an Auditor rejection to see how immutable child revisions are spawned.",
    descId:
      "Jalankan persetujuan berjenjang dan coba penolakan Auditor untuk melihat bagaimana record revisi turunan dibuat secara permanen.",
  },
}

export function hasCaseSimulator(slug: string): slug is SupportedSimulatorSlug {
  return slug === "sync" || slug === "logistics"
}

export function ArchitectureSimulatorDialog({ slug }: { slug: string }) {
  const { locale, t } = useLanguage()

  if (!hasCaseSimulator(slug)) {
    return null
  }

  const meta = SIMULATOR_META[slug]

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="xs"
          className="border-brand-border bg-brand-soft text-brand hover:bg-brand-soft/80 hover:text-brand"
        >
          <PlayIcon data-icon="inline-start" />
          {t(UI_COPY.simulator.buttonLabel)}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className="border-brand-border bg-brand-soft font-mono text-[11px] text-brand"
            >
              {t(UI_COPY.simulator.badgeLabel)}
            </Badge>
          </div>
          <DialogTitle>
            {locale === "en" ? meta.titleEn : meta.titleId}
          </DialogTitle>
          <DialogDescription>
            {locale === "en" ? meta.descEn : meta.descId}
          </DialogDescription>
        </DialogHeader>

        {slug === "sync" ? <PosSyncSimulator /> : <CarWorkflowSimulator />}
      </DialogContent>
    </Dialog>
  )
}
