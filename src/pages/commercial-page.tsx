import * as React from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import {
  ArrowRightIcon,
  BriefcaseIcon,
  ExternalLinkIcon,
  SearchIcon,
  SparklesIcon,
} from "lucide-react"

import { CaseStudyView } from "@/components/case-study-view"
import { DemoPreviewCard } from "@/components/demo-preview-card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useLanguage } from "@/context/language-context"
import { COMMERCIAL_CASES, LIVE_DEMOS } from "@/data/commercial"
import { UI_COPY } from "@/data/profile"

type DemoFilter = "all" | "work" | "personal"

const DEMO_TO_CASE_SLUG: Record<string, string> = {
  "merch-studio": "merch-studio",
  "smartpos-hybrid": "smartpos-hybrid",
  "sistem-keuangan-keluarga": "sistem-keuangan-keluarga",
  "website-iklan-jmrb": "website-iklan-jmrb",
  footballnesia: "footballnesia",
  "sibkat-cianjur": "sibkat-cianjur",
  "akun-digi": "sync",
  "inni-pos": "sync",
  "full-suite": "sync",
}

export function CommercialPage() {
  const { slug } = useParams<{ slug?: string }>()
  const navigate = useNavigate()
  const { locale, t } = useLanguage()
  const copy = UI_COPY.commercialPage

  const [demoFilter, setDemoFilter] = React.useState<DemoFilter>("all")
  const [demoQuery, setDemoQuery] = React.useState("")

  const matchedCaseIndex = COMMERCIAL_CASES.findIndex(
    (item) => item.slug === slug
  )
  const isCaseView = matchedCaseIndex >= 0
  const activeCaseIndex = isCaseView ? matchedCaseIndex : 0
  const activeCase = COMMERCIAL_CASES[activeCaseIndex]
  const topTab = isCaseView ? "cases" : "demos"

  const workCount = LIVE_DEMOS.filter((d) => d.experienceRef?.isWork).length
  const personalCount = LIVE_DEMOS.length - workCount

  const normalizedQuery = demoQuery.trim().toLowerCase()
  const filteredDemos = LIVE_DEMOS.filter((demo) => {
    if (demoFilter === "work" && !demo.experienceRef?.isWork) return false
    if (demoFilter === "personal" && demo.experienceRef?.isWork) return false
    if (!normalizedQuery) return true
    const haystack = [
      demo.title[locale],
      demo.tag[locale],
      demo.description[locale],
      demo.experienceRef?.label[locale] ?? "",
      ...demo.features[locale],
    ]
      .join(" ")
      .toLowerCase()
    return haystack.includes(normalizedQuery)
  })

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

        <TabsContent value="demos" className="flex flex-col gap-3.5">
          {/* Quick Filter Pills + Instant Search so visitors don't have to scroll to find demos */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border bg-muted/40 p-1">
              {(
                [
                  {
                    id: "all",
                    label: locale === "en" ? "All" : "Semua",
                    count: LIVE_DEMOS.length,
                  },
                  {
                    id: "work",
                    label: locale === "en" ? "Work Experience" : "Pengalaman Kerja",
                    count: workCount,
                  },
                  {
                    id: "personal",
                    label: locale === "en" ? "Personal" : "Mandiri",
                    count: personalCount,
                  },
                ] as const
              ).map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setDemoFilter(pill.id)}
                  className={
                    demoFilter === pill.id
                      ? "inline-flex items-center gap-1.5 rounded-md bg-background px-2.5 py-1 text-xs font-medium text-foreground shadow-xs"
                      : "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                  }
                >
                  <span>{pill.label}</span>
                  <span className="font-mono text-[10px] opacity-70">
                    {pill.count}
                  </span>
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={demoQuery}
                onChange={(e) => setDemoQuery(e.target.value)}
                placeholder={
                  locale === "en"
                    ? "Filter demos, stack, or company…"
                    : "Cari demo, teknologi, atau perusahaan…"
                }
                className="h-8 pl-8 text-xs"
              />
            </div>
          </div>

          {filteredDemos.length === 0 ? (
            <div className="rounded-xl border bg-card p-8 text-center text-sm text-muted-foreground">
              {locale === "en"
                ? "No matching demos found."
                : "Tidak ada demo yang cocok."}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {filteredDemos.map((demo) => {
                const features = demo.features[locale]
                const linkedSlug = DEMO_TO_CASE_SLUG[demo.id]
                return (
                  <div
                    key={demo.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border bg-card p-3.5 transition-colors hover:border-brand-border/60 hover:bg-muted/20"
                  >
                    <div className="flex flex-col gap-2.5">
                      <DemoPreviewCard
                        demoId={demo.id}
                        urlLabel={t(demo.urlLabel)}
                        className="w-full md:w-full lg:w-full"
                      />

                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge variant="secondary" className="text-[11px]">
                          {t(demo.tag)}
                        </Badge>
                        {demo.experienceRef &&
                          (demo.experienceRef.isWork &&
                          demo.experienceRef.path ? (
                            <Link to={demo.experienceRef.path}>
                              <Badge
                                variant="outline"
                                className="border-brand-border bg-brand-soft text-[11px] text-brand transition-colors hover:bg-brand-soft/80"
                              >
                                <BriefcaseIcon data-icon="inline-start" />
                                {t(demo.experienceRef.label)}
                              </Badge>
                            </Link>
                          ) : (
                            <Badge
                              variant="outline"
                              className="text-[11px] text-muted-foreground"
                            >
                              <SparklesIcon data-icon="inline-start" />
                              {t(demo.experienceRef.label)}
                            </Badge>
                          ))}
                      </div>

                      <div className="flex flex-col gap-1">
                        <h2 className="text-sm font-semibold tracking-tight text-foreground">
                          {t(demo.title)}
                        </h2>
                        <p className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                          {t(demo.description)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] text-muted-foreground">
                        {features.slice(0, 4).map((feature, idx) => (
                          <React.Fragment key={feature}>
                            <span>{feature}</span>
                            {idx < Math.min(features.length, 4) - 1 && (
                              <span aria-hidden="true">·</span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>

                      {demo.disclaimer && (
                        <p className="text-[11px] leading-snug text-muted-foreground/85 italic">
                          {t(demo.disclaimer)}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2.5">
                      <Button variant="outline" size="xs" asChild>
                        <a href={demo.href} target="_blank" rel="noreferrer">
                          {t(demo.ctaLabel)}
                          <ExternalLinkIcon data-icon="inline-end" />
                        </a>
                      </Button>

                      {linkedSlug && (
                        <Button
                          variant="ghost"
                          size="xs"
                          onClick={() => selectCaseSlug(linkedSlug)}
                          className="text-muted-foreground hover:text-brand"
                        >
                          {locale === "en" ? "Case Study" : "Studi Kasus"}
                          <ArrowRightIcon data-icon="inline-end" />
                        </Button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-muted/30 px-4 py-3">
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
