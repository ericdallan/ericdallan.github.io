import { Link } from "react-router-dom"
import { ArrowRightIcon, PrinterIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useLanguage } from "@/context/language-context"
import { PROFILE, PROFILE_FACTS, QUICK_ENTRIES, UI_COPY } from "@/data/profile"
import type { QuickEntry } from "@/types/portfolio"

function QuickEntryCard({ entry }: { entry: QuickEntry }) {
  const { t } = useLanguage()
  const Icon = entry.icon
  const isCodeCount = entry.path === "/enterprise"

  return (
    <Link
      to={entry.path}
      className="group/entry block rounded-xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      <Card className="h-full justify-between transition-all duration-150 group-hover/entry:bg-muted/30 group-hover/entry:ring-brand-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground transition-colors group-hover/entry:bg-brand-soft group-hover/entry:text-brand">
              <Icon className="size-4" />
            </span>
            <span>{t(entry.title)}</span>
          </CardTitle>
          <CardAction>
            <Badge
              variant="outline"
              className={
                isCodeCount
                  ? "border-brand-border bg-brand-soft font-mono text-brand"
                  : undefined
              }
            >
              {t(entry.count)}
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="flex-1">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {t(entry.description)}
          </p>
        </CardContent>
        <CardFooter className="justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors group-hover/entry:text-brand">
            <span>{t(entry.actionLabel)}</span>
            <ArrowRightIcon className="size-3.5 transition-transform duration-150 group-hover/entry:translate-x-0.5" />
          </span>
        </CardFooter>
      </Card>
    </Link>
  )
}

export function OverviewPage() {
  const { locale, t } = useLanguage()

  return (
    <div className="flex flex-col gap-5">
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-2.5">
          <h1 className="text-4xl leading-[1.08] font-bold tracking-[-0.03em] md:text-[42px]">
            {PROFILE.fullName}
          </h1>
          <div className="flex max-w-full flex-wrap items-center gap-2">
            <Badge
              variant="outline"
              className="h-auto max-w-full gap-2 border-brand-border bg-brand-soft py-1 text-left text-xs font-medium text-foreground whitespace-normal"
            >
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full bg-status-live"
              />
              <span>
                {t(PROFILE.currentRoleBadge)}{" "}
                <span className="font-mono text-muted-foreground tabular-nums">
                  ({t(PROFILE.currentRolePeriod)})
                </span>
              </span>
            </Badge>
          </div>
          <div className="flex max-w-3xl flex-col gap-2 text-sm leading-relaxed text-muted-foreground md:text-[15px]">
            {PROFILE.bioParagraphs[locale].map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button asChild>
            <Link to="/enterprise">
              {t(PROFILE.primaryCta)}
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/commercial">{t(PROFILE.secondaryCta)}</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link to="/contact">{t(PROFILE.contactCta)}</Link>
          </Button>
          <Button variant="outline" onClick={() => window.print()}>
            <PrinterIcon data-icon="inline-start" />
            {t(UI_COPY.printResume.buttonLabel)}
          </Button>
        </div>

        <Card size="sm" className="py-0">
          <CardContent className="grid grid-cols-1 divide-y divide-border p-0 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {PROFILE_FACTS.map((fact) => (
              <div key={fact.label.en} className="flex flex-col gap-1 px-4 py-3">
                <span className="text-xs text-muted-foreground">
                  {t(fact.label)}
                </span>
                <span className="text-sm font-medium text-foreground">
                  {t(fact.value)}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <Separator />

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {QUICK_ENTRIES.map((entry) => (
          <QuickEntryCard key={entry.path} entry={entry} />
        ))}
      </section>
    </div>
  )
}
