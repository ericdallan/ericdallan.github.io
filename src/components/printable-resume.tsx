import { useLanguage } from "@/context/language-context"
import { RESUME_DATA } from "@/data/resume"

function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="mb-1.5 border-b-[1.5px] border-[#111827] pb-0.5 text-[11pt] font-bold tracking-[0.02em] text-[#09090b] uppercase">
      {children}
    </h2>
  )
}

export function PrintableResume() {
  const { locale, t } = useLanguage()
  const { headings, education } = RESUME_DATA

  return (
    <article
      aria-label="Curriculum Vitae"
      className="hidden box-border bg-white px-[16mm] text-[9.6pt] leading-[1.36] text-[#111827] print:block"
    >
      <header className="mb-3 text-center">
        <h1 className="text-[19pt] leading-tight font-bold tracking-[-0.01em] text-[#09090b]">
          {RESUME_DATA.fullName}
        </h1>
        <p className="mt-1 text-[9pt] text-[#3f3f46]">
          <span>{t(RESUME_DATA.location)}</span>
          <span className="mx-1.5 text-[#a1a1aa]">|</span>
          <span>{RESUME_DATA.phone}</span>
          <span className="mx-1.5 text-[#a1a1aa]">|</span>
          <a
            href={`mailto:${RESUME_DATA.email}`}
            className="text-[#1d4ed8] underline"
          >
            {RESUME_DATA.email}
          </a>
          <span className="mx-1.5 text-[#a1a1aa]">|</span>
          <a
            href={RESUME_DATA.links.linkedin}
            className="text-[#1d4ed8] underline"
          >
            LinkedIn
          </a>
          <span className="mx-1.5 text-[#a1a1aa]">|</span>
          <a
            href={RESUME_DATA.links.github}
            className="text-[#1d4ed8] underline"
          >
            GitHub
          </a>
          <span className="mx-1.5 text-[#a1a1aa]">|</span>
          <a
            href={RESUME_DATA.links.portfolio}
            className="text-[#1d4ed8] underline"
          >
            Portfolio
          </a>
        </p>
      </header>

      <section className="mb-3">
        <SectionHeading>{t(headings.summary)}</SectionHeading>
        <p className="text-justify text-[9.5pt] text-[#18181b]">
          {t(RESUME_DATA.summary)}
        </p>
      </section>

      <section className="mb-3">
        <SectionHeading>{t(headings.skills)}</SectionHeading>
        <div className="grid grid-cols-[92px_1fr] gap-x-2 gap-y-0.5 text-[9.4pt]">
          {RESUME_DATA.skills.map((skill) => (
            <div key={skill.label.en} className="contents">
              <span className="font-medium text-[#18181b]">
                {t(skill.label)}:
              </span>
              <span className="text-[#18181b]">{skill.items}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-3">
        <SectionHeading>{t(headings.experience)}</SectionHeading>
        <div className="flex flex-col gap-2.5">
          {RESUME_DATA.experience.map((job) => (
            <div key={job.company} className="flex flex-col gap-1">
              <div className="print-avoid-break flex items-baseline justify-between gap-4">
                <div className="text-[10pt] text-[#09090b]">
                  <span className="font-bold">{t(job.role)}</span>
                  <span className="mx-1.5 text-[#71717a]">|</span>
                  <span>{job.company}</span>
                </div>
                <span className="shrink-0 text-[9.2pt] text-[#52525b]">
                  {t(job.period)}
                </span>
              </div>

              {job.groups.map((group, groupIdx) => (
                <div
                  key={groupIdx}
                  className="print-avoid-break flex flex-col gap-0.5"
                >
                  {group.heading && (
                    <h3 className="mt-0.5 text-[9.4pt] font-semibold text-[#18181b] italic">
                      {t(group.heading)}
                    </h3>
                  )}
                  <ul className="ml-4 flex list-disc flex-col gap-0.5 text-[9.3pt] text-[#18181b]">
                    {group.bullets[locale].map((bullet, idx) => (
                      <li key={idx} className="leading-[1.35]">
                        {bullet.lead && (
                          <strong className="font-semibold text-[#09090b]">
                            {bullet.lead}:{" "}
                          </strong>
                        )}
                        <span>{bullet.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-3">
        <SectionHeading>{t(headings.projects)}</SectionHeading>
        <div className="flex flex-col gap-2 text-[9.3pt]">
          {RESUME_DATA.featuredProjects.map((project) => (
            <div
              key={project.url}
              className="print-avoid-break flex flex-col gap-0.5"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-bold text-[#09090b]">{project.name}</span>
                <a
                  href={project.url}
                  className="shrink-0 text-[9pt] text-[#1d4ed8] underline"
                >
                  {project.urlLabel}
                </a>
              </div>
              <p className="text-[#18181b]">{t(project.summary)}</p>
              <p className="text-[8.8pt] text-[#52525b]">
                <span className="font-semibold text-[#27272a]">Stack: </span>
                {project.stack}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="print-avoid-break mb-3">
        <SectionHeading>{t(headings.education)}</SectionHeading>
        <div className="flex flex-col gap-0.5 text-[9.4pt]">
          <div className="flex items-baseline justify-between gap-4">
            <div className="text-[10pt] text-[#09090b]">
              <span className="font-bold">{t(education.degree)}</span>
              <span className="mx-1.5 text-[#71717a]">|</span>
              <span>{education.institution}</span>
            </div>
            <span className="shrink-0 text-[9.2pt] text-[#52525b]">
              {education.period}
            </span>
          </div>
          <div className="text-[#27272a]">
            {t(education.gpaLabel)}: {education.gpa}
          </div>
          <div className="text-[#27272a]">
            {t(education.finalProjectLabel)}: {t(education.finalProject)}
          </div>
        </div>
      </section>

      <section className="print-avoid-break mb-3">
        <SectionHeading>{t(headings.certifications)}</SectionHeading>
        <div className="flex flex-col gap-0.5 text-[9.4pt]">
          {RESUME_DATA.certifications.map((cert) => (
            <div key={cert.title.en}>
              <span className="font-medium text-[#09090b]">{t(cert.title)}</span>
              <span className="text-[#52525b]"> — {cert.issuer}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="print-avoid-break">
        <SectionHeading>{t(headings.organization)}</SectionHeading>
        <div className="flex flex-col gap-1 text-[9.4pt]">
          {RESUME_DATA.organizations.map((org) => (
            <div
              key={`${org.org}-${org.period.en}`}
              className="flex items-baseline justify-between gap-4"
            >
              <div>
                <span className="font-bold text-[#09090b]">{t(org.role)}</span>
                <span className="mx-1.5 text-[#71717a]">|</span>
                <span className="text-[#18181b]">{org.org}</span>
              </div>
              <span className="shrink-0 text-[9.2pt] text-[#52525b]">
                {t(org.period)}
              </span>
            </div>
          ))}
        </div>
      </section>
    </article>
  )
}
