import * as React from "react"
import type { Locale, LocalizedText } from "@/types/portfolio"

interface LanguageContextValue {
  locale: Locale
  setLocale: (next: Locale) => void
  t: (text: LocalizedText) => string
}

const STORAGE_KEY = "lang"

const LanguageContext = React.createContext<LanguageContextValue | undefined>(
  undefined
)

function readInitialLocale(): Locale {
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved === "id" ? "id" : "en"
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<Locale>(readInitialLocale)

  const setLocale = React.useCallback((next: Locale) => {
    localStorage.setItem(STORAGE_KEY, next)
    document.documentElement.lang = next
    setLocaleState(next)
  }, [])

  React.useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const t = React.useCallback(
    (text: LocalizedText) => text[locale],
    [locale]
  )

  const value = React.useMemo(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t]
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = React.useContext(LanguageContext)
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return ctx
}
