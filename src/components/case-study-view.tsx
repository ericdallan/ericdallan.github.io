import * as React from "react"
import { Link } from "react-router-dom"
import {
  AlertTriangleIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  BriefcaseIcon,
  CircleAlertIcon,
  ExternalLinkIcon,
  GaugeIcon,
  GitBranchIcon,
  LayersIcon,
  LockIcon,
  SparklesIcon,
  WrenchIcon,
} from "lucide-react"

import { ArchitectureSimulatorDialog } from "@/components/simulators/architecture-simulator-dialog"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useLanguage } from "@/context/language-context"
import { UI_COPY } from "@/data/profile"
import type { CaseStudy, FlowRow } from "@/types/portfolio"

interface CaseStudyViewProps {
  study: CaseStudy
  currentIndex: number
  totalCount: number
  onPrev: () => void
  onNext: () => void
}

const FORMULA_OPERATORS = ["+", "÷", "="]

function FlowSchematic({
  flow,
  locale,
}: {
  flow: FlowRow
  locale: "en" | "id"
}) {
  const steps = flow.steps[locale]

  return (
    <div className="flex flex-col gap-1">
      {flow.label && (
        <span className="text-xs font-medium text-muted-foreground">
          {flow.label[locale]}
        </span>
      )}
      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {steps.map((step, idx) => {
          const prevOperator =
            flow.operator === "formula"
              ? FORMULA_OPERATORS[idx - 1] ?? "→"
              : flow.operator ?? "→"

          return (
            <span
              key={`${step}-${idx}`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="font-mono text-xs text-brand"
                >
                  {prevOperator}
                </span>
              )}
              <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-xs text-foreground">
                {step}
              </span>
            </span>
          )
        })}
      </div>
    </div>
  )
}

export function CaseStudyView({
  study,
  currentIndex,
  totalCount,
  onPrev,
  onNext,
}: CaseStudyViewProps) {
  const { locale, t } = useLanguage()
  const labels = UI_COPY.caseLabels

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return
      }
      if (event.key === "ArrowLeft" && currentIndex > 0) {
        event.preventDefault()
        onPrev()
      } else if (event.key === "ArrowRight" && currentIndex < totalCount - 1) {
        event.preventDefault()
        onNext()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [currentIndex, totalCount, onPrev, onNext])

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-semibold tracking-tight md:text-lg">
          {t(study.title)}
        </h2>
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge
            variant="outline"
            className="border-brand-border bg-brand-soft font-mono text-[11px] text-brand"
          >
            {study.code}
          </Badge>
          <Badge variant="secondary" className="text-[11px]">
            {t(study.category)}
          </Badge>
          {study.experienceRef &&
            (study.experienceRef.isWork && study.experienceRef.path ? (
              <Link to={study.experienceRef.path}>
                <Badge
                  variant="outline"
                  className="border-brand-border bg-brand-soft text-[11px] text-brand transition-colors hover:bg-brand-soft/80"
                >
                  <BriefcaseIcon data-icon="inline-start" />
                  {t(study.experienceRef.label)}
                </Badge>
              </Link>
            ) : (
              <Badge
                variant="outline"
                className="text-[11px] text-muted-foreground"
              >
                <SparklesIcon data-icon="inline-start" />
                {t(study.experienceRef.label)}
              </Badge>
            ))}
          {study.scopeBadge && (
            <Badge variant="outline" className="text-[11px]">
              {t(study.scopeBadge)}
            </Badge>
          )}
          {study.isInternal && (
            <Badge variant="outline" className="text-[11px]">
              <LockIcon data-icon="inline-start" />
              {t(labels.internalApp)}
            </Badge>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 lg:grid-cols-12">
        <div className="flex flex-col gap-2.5 lg:col-span-7">
          <Card size="sm" className="py-2.5">
            <CardContent className="flex flex-col gap-2.5">
              <div className="flex flex-col gap-1">
                <h3 className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                  <CircleAlertIcon className="size-3.5 text-muted-foreground" />
                  <span>{t(labels.problem)}</span>
                </h3>
                <p className="text-[13px] leading-[1.45] text-muted-foreground">
                  {t(study.problem)}
                </p>
              </div>
              <Separator />
              <div className="flex flex-col gap-1">
                <h3 className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                  <WrenchIcon className="size-3.5 text-brand" />
                  <span>{t(labels.built)}</span>
                </h3>
                <p className="text-[13px] leading-[1.45] text-muted-foreground">
                  {t(study.built)}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card size="sm" className="gap-2 py-2.5">
            <CardHeader>
              <CardTitle className="flex items-center gap-1.5">
                <GitBranchIcon className="size-3.5 text-brand" />
                <span>{t(study.flowHeading)}</span>
              </CardTitle>
              <CardAction className="flex items-center gap-1.5">
                {study.liveUrl && (
                  <Button
                    variant="outline"
                    size="xs"
                    asChild
                    className="border-brand-border bg-brand-soft text-brand hover:bg-brand-soft/80 hover:text-brand"
                  >
                    <a href={study.liveUrl} target="_blank" rel="noreferrer">
                      {t(labels.openLiveDemo)}
                      <ExternalLinkIcon data-icon="inline-end" />
                    </a>
                  </Button>
                )}
                <ArchitectureSimulatorDialog slug={study.slug} />
              </CardAction>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              {study.flows.map((flow, index) => (
                <React.Fragment key={index}>
                  {index > 0 && <Separator />}
                  <FlowSchematic flow={flow} locale={locale} />
                </React.Fragment>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-col gap-2.5 lg:col-span-5">
          <Card size="sm" className="gap-0 py-0">
            <CardHeader className="border-b py-2">
              <CardTitle className="flex items-center gap-1.5">
                <GaugeIcon className="size-3.5 text-brand" />
                <span>{t(labels.result)}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-3 divide-x divide-border p-0">
              {study.metrics.map((metric, idx) => (
                <div key={idx} className="flex flex-col gap-0.5 px-3 py-2">
                  <span className="font-mono text-base font-semibold tracking-tight text-brand tabular-nums">
                    {t(metric.value)}
                  </span>
                  <span className="text-[11px] leading-snug text-muted-foreground">
                    {t(metric.label)}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Alert className="py-2">
            <AlertTriangleIcon className="text-brand" />
            <AlertTitle className="text-xs font-semibold">
              {t(labels.challenge)}
            </AlertTitle>
            <AlertDescription className="text-[13px] leading-[1.42]">
              {t(study.challenge)}
            </AlertDescription>
          </Alert>

          <Card size="sm" className="gap-2 py-2.5">
            <CardHeader>
              <CardTitle className="flex items-center gap-1.5">
                <LayersIcon className="size-3.5 text-muted-foreground" />
                <span>{t(labels.stack)}</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <div className="flex flex-wrap gap-1">
                {study.stack[locale].map((tech) => (
                  <Badge key={tech} variant="secondary" className="text-[11px]">
                    {tech}
                  </Badge>
                ))}
              </div>
              {study.extraSection && (
                <>
                  <Separator />
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-medium text-foreground">
                      {t(study.extraSection.label)}
                    </span>
                    <ul className="grid grid-cols-1 items-start gap-x-3 gap-y-1 text-xs text-muted-foreground sm:grid-cols-2">
                      {study.extraSection.items[locale].map((item) => (
                        <li key={item} className="flex items-start gap-1.5">
                          <span
                            aria-hidden="true"
                            className="mt-[5px] size-[5px] shrink-0 rounded-full bg-brand"
                          />
                          <span className="leading-snug">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-2">
        <div className="max-w-xl text-xs text-muted-foreground">
          {study.disclaimer
            ? t(study.disclaimer)
            : study.isInternal
              ? t(labels.internalNote)
              : null}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onPrev}
            disabled={currentIndex === 0}
          >
            <ArrowLeftIcon data-icon="inline-start" />
            {t(labels.prevCase)}
          </Button>
          <span className="min-w-12 text-center font-mono text-xs text-muted-foreground tabular-nums">
            {currentIndex + 1} / {totalCount}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={onNext}
            disabled={currentIndex === totalCount - 1}
          >
            {t(labels.nextCase)}
            <ArrowRightIcon data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </div>
  )
}
