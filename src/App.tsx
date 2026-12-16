import { HashRouter, Navigate, Route, Routes } from "react-router-dom"

import { AppShell } from "@/components/app-shell"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { LanguageProvider } from "@/context/language-context"
import { AnalystPage } from "@/pages/analyst-page"
import { CommercialPage } from "@/pages/commercial-page"
import { ContactPage } from "@/pages/contact-page"
import { EnterprisePage } from "@/pages/enterprise-page"
import { ExperiencePage } from "@/pages/experience-page"
import { OverviewPage } from "@/pages/overview-page"

export function App() {
  return (
    <LanguageProvider>
      <TooltipProvider>
        <HashRouter>
          <Routes>
            <Route element={<AppShell />}>
              <Route path="/" element={<OverviewPage />} />
              <Route path="/experience" element={<ExperiencePage />} />
              <Route path="/enterprise" element={<EnterprisePage />} />
              <Route path="/enterprise/:slug" element={<EnterprisePage />} />
              <Route path="/commercial" element={<CommercialPage />} />
              <Route path="/commercial/:slug" element={<CommercialPage />} />
              <Route path="/analyst" element={<AnalystPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </HashRouter>
        <Toaster position="bottom-right" />
      </TooltipProvider>
    </LanguageProvider>
  )
}

export default App
