import * as React from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import {
  ArrowRightIcon,
  BriefcaseIcon,
  ExternalLinkIcon,
  SparklesIcon,
} from "lucide-react"

import { CaseStudyView } from "@/components/case-study-view"
import { DemoPreviewCard } from "@/components/demo-preview-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useLanguage } from "@/context/language-context"
import { COMMERCIAL_CASES, LIVE_DEMOS } from "@/data/commercial"
import { UI_COPY } from "@/data/profile"

export function CommercialPage() {
  const { slug } = useParams<{ slug?: string }>()
  const navigate = useNavigate()
  const { locale, t } = useLanguage()
  const copy = UI_COPY.commercialPage

  const matchedCaseIndex = COMMERCIAL_CASES.findIndex(
    (item) => item.slug === slug
  )
  const isCaseView = matchedCaseIndex >= 0
  const activeCaseIndex = isCaseView ? matchedCaseIndex : 0
  const activeCase = COMMERCIAL_CASES[activeCaseIndex]
  const topTab = isCaseView ? "cases" : "demos"

  const handleTopTabChange = (nextTab: string) => {
    if (nextTab === "demos") {
      navigate("/commercial", { replace: true })
      return
    }
    navigate(`/commercial/${activeCase.slug}`, { replace: true })
  }

  const selectCaseSlug = (nextSlug: string) => {
    navigate(`/commercial/${nextSlug}`, { replace: true })
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
          {t(copy.title)}
        </h1>
        <p className="text-sm text-muted-foreground">{t(copy.subtitle)}</p>
      </div>

      <Tabs
        value={topTab}
        onValueChange={handleTopTabChange}
        className="flex flex-col gap-4"
      >
        <TabsList className="w-fit">
          <TabsTrigger value="demos" className="px-3">
            {t(copy.demosTab)} ({LIVE_DEMOS.length})
          </TabsTrigger>
          <TabsTrigger value="cases" className="px-3">
            {t(copy.casesTab)} ({COMMERCIAL_CASES.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="demos">
          <div className="divide-y divide-border overflow-hidden rounded-xl border bg-card">
            {LIVE_DEMOS.map((demo) => {
              const features = demo.features[locale]
              return (
                <div
                  key={demo.id}
                  className="flex flex-col gap-3.5 p-4 transition-colors hover:bg-muted/30 md:flex-row md:items-center md:justify-between md:gap-5"
                >
                  <div className="flex min-w-0 flex-1 flex-col gap-3.5 sm:flex-row sm:items-center">
                    <DemoPreviewCard
                      demoId={demo.id}
                      urlLabel={t(demo.urlLabel)}
                    />
                    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-semibold tracking-tight text-foreground">
                          {t(demo.title)}
                        </h2>
                        <Badge variant="secondary">{t(demo.tag)}</Badge>
                        {demo.experienceRef &&
                          (demo.experienceRef.isWork &&
                          demo.experienceRef.path ? (
                            <Link to={demo.experienceRef.path}>
                              <Badge
                                variant="outline"
                                className="border-brand-border bg-brand-soft text-brand transition-colors hover:bg-brand-soft/80"
                              >
                                <BriefcaseIcon data-icon="inline-start" />
                                {t(demo.experienceRef.label)}
                              </Badge>
                            </Link>
                          ) : (
                            <Badge
                              variant="outline"
                              className="text-muted-foreground"
                            >
                              <SparklesIcon data-icon="inline-start" />
                              {t(demo.experienceRef.label)}
                            </Badge>
                          ))}
                      </div>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {t(demo.description)}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
                        {features.map((feature, idx) => (
                          <React.Fragment key={feature}>
                            <span>{feature}</span>
                            {idx < features.length - 1 && (
                              <span aria-hidden="true">·</span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                      {demo.disclaimer && (
                        <p className="text-[11px] text-muted-foreground/85 italic">
                          {t(demo.disclaimer)}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-3 md:flex-col md:items-end md:gap-2">
                    <span className="font-mono text-xs whitespace-nowrap text-muted-foreground">
                      {t(demo.urlLabel)}
                    </span>
                    <Button variant="outline" size="sm" asChild>
                      <a href={demo.href} target="_blank" rel="noreferrer">
                        {t(demo.ctaLabel)}
                        <ExternalLinkIcon data-icon="inline-end" />
                      </a>
                    </Button>
                  </div>
                </div>
              )
            })}

            <div className="flex flex-wrap items-center justify-between gap-3 bg-muted/30 px-5 py-3.5">
              <p className="max-w-2xl text-xs leading-relaxed text-muted-foreground">
                {t(copy.casesCallout)}
              </p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => selectCaseSlug(COMMERCIAL_CASES[0].slug)}
              >
                {t(copy.inspectCases)}
                <ArrowRightIcon data-icon="inline-end" />
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="cases" className="flex flex-col gap-3.5">
          <Tabs
            value={activeCase.slug}
            onValueChange={selectCaseSlug}
            className="flex flex-col gap-3.5"
          >
            <TabsList className="h-auto w-full flex-wrap justify-start gap-1 p-1 sm:w-fit">
              {COMMERCIAL_CASES.map((item) => (
                <TabsTrigger
                  key={item.slug}
                  value={item.slug}
                  className="group/tab gap-1.5 px-2.5 py-1.5"
                >
                  <span className="font-mono text-xs text-muted-foreground group-data-active/tab:text-brand">
                    {item.code}
                  </span>
                  <span>{t(item.tabLabel)}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {COMMERCIAL_CASES.map((item, idx) => (
              <TabsContent key={item.slug} value={item.slug}>
                <CaseStudyView
                  study={item}
                  currentIndex={idx}
                  totalCount={COMMERCIAL_CASES.length}
                  onPrev={() =>
                    idx > 0 && selectCaseSlug(COMMERCIAL_CASES[idx - 1].slug)
                  }
                  onNext={() =>
                    idx < COMMERCIAL_CASES.length - 1 &&
                    selectCaseSlug(COMMERCIAL_CASES[idx + 1].slug)
                  }
                />
              </TabsContent>
            ))}
          </Tabs>
        </TabsContent>
      </Tabs>
    </div>
  )
}
