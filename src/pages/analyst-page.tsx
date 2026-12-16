import * as React from "react"
import { ExternalLinkIcon, FolderOpenIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/context/language-context"
import { ANALYST_ARCHIVE_URL, ANALYST_PROJECTS } from "@/data/analyst"
import { UI_COPY } from "@/data/profile"

export function AnalystPage() {
  const { locale, t } = useLanguage()
  const copy = UI_COPY.analystPage

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex max-w-2xl flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
            {t(copy.title)}
          </h1>
          <p className="text-sm text-muted-foreground">{t(copy.subtitle)}</p>
        </div>
        <Button variant="outline" size="sm" asChild>
          <a href={ANALYST_ARCHIVE_URL} target="_blank" rel="noreferrer">
            <FolderOpenIcon data-icon="inline-start" />
            {t(copy.openArchive)}
            <ExternalLinkIcon data-icon="inline-end" />
          </a>
        </Button>
      </div>

      <div className="divide-y divide-border overflow-hidden rounded-xl border bg-card">
        {ANALYST_PROJECTS.map((project, index) => {
          const features = project.features[locale]
          const deliverables = project.deliverables[locale]
          const indexCode = String(index + 1).padStart(2, "0")

          return (
            <div
              key={project.id}
              className="flex flex-col gap-2.5 p-4 transition-colors hover:bg-muted/30 md:flex-row md:items-start md:justify-between md:gap-6 md:px-5"
            >
              <div className="flex max-w-3xl flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-medium text-brand tabular-nums">
                    {indexCode}
                  </span>
                  <h2 className="text-base font-semibold tracking-tight text-foreground">
                    {t(project.title)}
                  </h2>
                  <Badge variant="secondary">{t(project.category)}</Badge>
                </div>

                <p className="text-xs font-medium text-muted-foreground">
                  {t(project.context)}
                </p>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t(project.description)}
                </p>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-0.5 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">
                    {t(copy.scopeLabel)}:
                  </span>
                  {features.map((feature, idx) => (
                    <React.Fragment key={feature}>
                      <span>{feature}</span>
                      {idx < features.length - 1 && (
                        <span aria-hidden="true">·</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 flex-col gap-1 md:w-52 md:items-end md:text-right">
                <span className="text-xs font-medium text-foreground">
                  {t(copy.deliverablesLabel)}
                </span>
                <span className="text-xs leading-relaxed text-muted-foreground">
                  {deliverables.join(" · ")}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
