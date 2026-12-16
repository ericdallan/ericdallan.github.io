import { useLanguage } from "@/context/language-context"
import { ANALYST_PROJECTS } from "@/data/analyst"
import { COMMERCIAL_CASES, LIVE_DEMOS } from "@/data/commercial"
import { ENTERPRISE_CASES } from "@/data/enterprise-cases"
import { EXPERIENCE_ROLES } from "@/data/experience"
import { PROFILE, UI_COPY } from "@/data/profile"

export function PrintableResume() {
  const { locale, t } = useLanguage()
  const copy = UI_COPY.printResume

  return (
    <article
      aria-label={t(copy.documentTitle)}
      className="hidden bg-white text-[#09090b] print:block"
    >
      <header className="border-b border-[#d4d4d8] pb-3">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-[#09090b]">
              {PROFILE.fullName}
            </h1>
            <p className="text-sm font-medium text-[#27272a]">
              {t(PROFILE.currentRoleBadge)} ({t(PROFILE.currentRolePeriod)})
            </p>
          </div>
          <div className="text-right font-mono text-[10px] leading-relaxed text-[#52525b]">
            <div>{PROFILE.location}</div>
            <div>{PROFILE.email}</div>
            <div>linkedin.com/in/subagja-eric-dallan · github.com/ericdallan</div>
            <div>ericdallan.github.io</div>
          </div>
        </div>
      </header>

      <section className="mt-3 flex flex-col gap-1.5">
        <h2 className="text-xs font-bold tracking-wider text-[#09090b] uppercase">
          {t(copy.summaryHeading)}
        </h2>
        <div className="flex flex-col gap-1 text-[11px] leading-relaxed text-[#27272a]">
          {PROFILE.bioParagraphs[locale].map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="mt-3.5 flex flex-col gap-2.5">
        <h2 className="border-b border-[#e4e4e7] pb-1 text-xs font-bold tracking-wider text-[#09090b] uppercase">
          {t(copy.experienceHeading)}
        </h2>
        {EXPERIENCE_ROLES.map((item) => (
          <div key={item.id} className="print-avoid-break flex flex-col gap-1">
            <div className="flex items-baseline justify-between gap-4">
              <div className="text-xs font-semibold text-[#09090b]">
                {t(item.role)}{" "}
                <span className="font-normal text-[#52525b]">
                  — {item.company} ({t(item.employmentType)})
                </span>
              </div>
              <span className="shrink-0 font-mono text-[10px] text-[#52525b]">
                {t(item.period)}
              </span>
            </div>
            <ul className="ml-4 flex list-disc flex-col gap-0.5 text-[10.5px] leading-snug text-[#27272a]">
              {item.highlights[locale].map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
            <p className="text-[10px] text-[#52525b]">
              <span className="font-semibold text-[#27272a]">Stack: </span>
              {item.skills.join(" · ")}
            </p>
          </div>
        ))}
      </section>

      <section className="mt-3.5 flex flex-col gap-1.5">
        <h2 className="border-b border-[#e4e4e7] pb-1 text-xs font-bold tracking-wider text-[#09090b] uppercase">
          {t(copy.enterpriseHeading)}
        </h2>
        <div className="flex flex-col gap-1.5">
          {ENTERPRISE_CASES.map((study) => (
            <div
              key={study.slug}
              className="print-avoid-break flex flex-col gap-0.5 text-[10.5px] leading-snug"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-semibold text-[#09090b]">
                  <span className="font-mono">{study.code}</span> ·{" "}
                  {t(study.title)}
                </span>
                <span className="shrink-0 text-[10px] text-[#52525b]">
                  {study.stack[locale].slice(0, 4).join(" · ")}
                </span>
              </div>
              <p className="text-[#27272a]">{t(study.built)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-3.5 flex flex-col gap-1.5">
        <h2 className="border-b border-[#e4e4e7] pb-1 text-xs font-bold tracking-wider text-[#09090b] uppercase">
          {t(copy.commercialHeading)}
        </h2>
        <div className="print-avoid-break flex flex-col gap-1 text-[10.5px] leading-snug text-[#27272a]">
          <p>
            <span className="font-semibold text-[#09090b]">
              {t(copy.liveDemosLabel)}:{" "}
            </span>
            {LIVE_DEMOS.map((demo) => `${t(demo.title)} (${t(demo.urlLabel)})`).join(
              " · "
            )}
          </p>
          <ul className="ml-4 flex list-disc flex-col gap-0.5">
            {COMMERCIAL_CASES.map((study) => (
              <li key={study.slug}>
                <span className="font-semibold text-[#09090b]">
                  {t(study.title)}:
                </span>{" "}
                {t(study.built)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-3.5 flex flex-col gap-1">
        <h2 className="border-b border-[#e4e4e7] pb-1 text-xs font-bold tracking-wider text-[#09090b] uppercase">
          {t(copy.analystHeading)}
        </h2>
        <div className="print-avoid-break grid grid-cols-2 gap-x-4 gap-y-1 text-[10px] leading-snug text-[#27272a]">
          {ANALYST_PROJECTS.map((project) => (
            <div key={project.id}>
              <span className="font-semibold text-[#09090b]">
                {t(project.title)}
              </span>{" "}
              <span className="text-[#52525b]">({t(project.context)})</span> —{" "}
              {project.deliverables[locale].join(", ")}
            </div>
          ))}
        </div>
      </section>
    </article>
  )
}
