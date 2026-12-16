import { useNavigate, useParams } from "react-router-dom"

import { CaseStudyView } from "@/components/case-study-view"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useLanguage } from "@/context/language-context"
import { ENTERPRISE_CASES } from "@/data/enterprise-cases"
import { UI_COPY } from "@/data/profile"

export function EnterprisePage() {
  const { slug } = useParams<{ slug?: string }>()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const copy = UI_COPY.enterprisePage

  const activeIndex = Math.max(
    0,
    ENTERPRISE_CASES.findIndex((item) => item.slug === slug)
  )
  const activeCase = ENTERPRISE_CASES[activeIndex] ?? ENTERPRISE_CASES[0]

  const selectSlug = (nextSlug: string) => {
    navigate(`/enterprise/${nextSlug}`, { replace: true })
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-0.5">
        <h1 className="text-xl font-semibold tracking-tight md:text-2xl">
          {t(copy.title)}
        </h1>
        <p className="text-xs text-muted-foreground md:text-sm">
          {t(copy.subtitle)}
        </p>
      </div>

      <Tabs
        value={activeCase.slug}
        onValueChange={selectSlug}
        className="flex flex-col gap-3"
      >
        <TabsList className="h-auto w-full flex-wrap justify-start gap-1 p-1 sm:w-fit">
          {ENTERPRISE_CASES.map((item) => (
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

        {ENTERPRISE_CASES.map((item, idx) => (
          <TabsContent key={item.slug} value={item.slug}>
            <CaseStudyView
              study={item}
              currentIndex={idx}
              totalCount={ENTERPRISE_CASES.length}
              onPrev={() =>
                idx > 0 && selectSlug(ENTERPRISE_CASES[idx - 1].slug)
              }
              onNext={() =>
                idx < ENTERPRISE_CASES.length - 1 &&
                selectSlug(ENTERPRISE_CASES[idx + 1].slug)
              }
            />
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
