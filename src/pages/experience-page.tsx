import * as React from "react"
import { Link } from "react-router-dom"
import {
  ArrowRightIcon,
  CalendarIcon,
  CheckCircle2Icon,
  ChevronRightIcon,
  ExternalLinkIcon,
  MapPinIcon,
} from "lucide-react"
import { cn } from "cn"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useLanguage } from "@/context/language-context"
import { EXPERIENCE_ROLES } from "@/data/experience"
import { UI_COPY } from "@/data/profile"

export function ExperiencePage() {
  const { locale, t } = useLanguage()
  const [selectedId, setSelectedId] = React.useState(EXPERIENCE_ROLES[0].id)
  const activeRole =
    EXPERIENCE_ROLES.find((item) => item.id === selectedId) ??
    EXPERIENCE_ROLES[0]
  const copy = UI_COPY.experiencePage

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-1.5">
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
          {t(copy.title)}
        </h1>
        <p className="text-sm text-muted-foreground">{t(copy.subtitle)}</p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div
          role="tablist"
          aria-label={t(copy.title)}
          className="flex flex-col gap-2.5 lg:col-span-4"
        >
          {EXPERIENCE_ROLES.map((item) => {
            const isSelected = item.id === activeRole.id
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(item.id)}
                className={cn(
                  "flex flex-col gap-1.5 rounded-xl border p-4 text-left transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  isSelected
                    ? "border-brand-border bg-card text-foreground shadow-xs"
                    : "border-border/70 bg-transparent text-muted-foreground hover:border-foreground/20 hover:bg-muted/40 hover:text-foreground"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    {item.isCurrent && (
                      <span
                        aria-hidden="true"
                        className="size-2 shrink-0 rounded-full bg-status-live"
                      />
                    )}
                    <span>{item.company}</span>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-muted-foreground">
                      {t(item.employmentType)}
                    </span>
                    <ChevronRightIcon
                      className={cn(
                        "size-3.5 transition-all",
                        isSelected
                          ? "translate-x-0 text-brand opacity-100"
                          : "-translate-x-1 opacity-0"
                      )}
                    />
                  </div>
                </div>
                <span className="text-xs font-medium text-muted-foreground">
                  {t(item.role)}
                </span>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {t(item.period)}
                </span>
              </button>
            )
          })}
        </div>

        <Card className="lg:col-span-8">
          <CardHeader>
            <CardTitle className="text-xl">{t(activeRole.role)}</CardTitle>
            <CardAction className="flex items-center gap-1.5">
              {activeRole.isCurrent && (
                <Badge
                  variant="outline"
                  className="gap-1.5 border-brand-border bg-brand-soft text-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-status-live"
                  />
                  {t(copy.currentBadge)}
                </Badge>
              )}
              <Badge variant="outline">{t(activeRole.employmentType)}</Badge>
            </CardAction>
            <CardDescription className="flex flex-col gap-2 pt-1">
              <span className="text-sm font-medium text-foreground">
                {activeRole.company}
              </span>
              <span className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
                  <CalendarIcon className="size-3.5" />
                  {t(activeRole.period)}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPinIcon className="size-3.5" />
                  {t(activeRole.location)}
                </span>
              </span>
            </CardDescription>
          </CardHeader>

          <CardContent className="flex flex-col gap-5">
            <div className="flex flex-col gap-2.5">
              <h2 className="text-sm font-medium text-foreground">
                {t(copy.highlightsTitle)}
              </h2>
              <ul className="flex flex-col gap-2.5">
                {activeRole.highlights[locale].map((bullet, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-brand" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Separator />

            <div className="flex flex-col gap-2.5">
              <h2 className="text-sm font-medium text-foreground">
                {t(copy.skillsTitle)}
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {activeRole.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>

          <CardFooter className="flex flex-wrap items-center justify-between gap-2">
            <Button size="sm" asChild>
              <Link to={activeRole.internalLink.path}>
                {t(activeRole.internalLink.label)}
                <ArrowRightIcon data-icon="inline-end" />
              </Link>
            </Button>
            {activeRole.externalLink && (
              <Button variant="outline" size="sm" asChild>
                <a
                  href={activeRole.externalLink.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {activeRole.externalLink.label}
                  <ExternalLinkIcon data-icon="inline-end" />
                </a>
              </Button>
            )}
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
