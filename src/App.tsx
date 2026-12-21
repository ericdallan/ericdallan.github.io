import * as React from "react"
import { HashRouter, Navigate, Route, Routes } from "react-router-dom"

import { AppShell } from "@/components/app-shell"
import { PrintableResume } from "@/components/printable-resume"
import { Skeleton } from "@/components/ui/skeleton"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { LanguageProvider } from "@/context/language-context"
import { LofiProvider } from "@/context/lofi-context"
import { OverviewPage } from "@/pages/overview-page"

const ExperiencePage = React.lazy(() =>
  import("@/pages/experience-page").then((m) => ({ default: m.ExperiencePage }))
)
const EnterprisePage = React.lazy(() =>
  import("@/pages/enterprise-page").then((m) => ({ default: m.EnterprisePage }))
)
const CommercialPage = React.lazy(() =>
  import("@/pages/commercial-page").then((m) => ({ default: m.CommercialPage }))
)
const AnalystPage = React.lazy(() =>
  import("@/pages/analyst-page").then((m) => ({ default: m.AnalystPage }))
)
const ContactPage = React.lazy(() =>
  import("@/pages/contact-page").then((m) => ({ default: m.ContactPage }))
)
const ArcadePage = React.lazy(() =>
  import("@/pages/arcade-page").then((m) => ({ default: m.ArcadePage }))
)

function PageFallback() {
  return (
    <div className="flex flex-col gap-4 py-2">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-4 w-96 max-w-full" />
      </div>
      <Skeleton className="h-64 w-full rounded-xl" />
    </div>
  )
}

export function App() {
  return (
    <LanguageProvider>
      <LofiProvider>
        <TooltipProvider>
          <HashRouter>
            <React.Suspense fallback={<PageFallback />}>
              <Routes>
                <Route element={<AppShell />}>
                  <Route path="/" element={<OverviewPage />} />
                  <Route path="/experience" element={<ExperiencePage />} />
                  <Route path="/enterprise" element={<EnterprisePage />} />
                  <Route
                    path="/enterprise/:slug"
                    element={<EnterprisePage />}
                  />
                  <Route path="/commercial" element={<CommercialPage />} />
                  <Route
                    path="/commercial/:slug"
                    element={<CommercialPage />}
                  />
                  <Route path="/analyst" element={<AnalystPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="/arcade" element={<ArcadePage />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Route>
              </Routes>
            </React.Suspense>
          </HashRouter>
          <PrintableResume />
          <Toaster position="bottom-right" />
        </TooltipProvider>
      </LofiProvider>
    </LanguageProvider>
  )
}

export default App
