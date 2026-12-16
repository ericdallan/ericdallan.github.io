import { GlobeIcon, MoonIcon, SunIcon } from "lucide-react"
import { toast } from "sonner"

import { useTheme } from "@/components/theme-provider"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useLanguage } from "@/context/language-context"
import { UI_COPY } from "@/data/profile"
import type { Locale } from "@/types/portfolio"

export function WorkspaceControls() {
  const { locale, setLocale, t } = useLanguage()
  const { theme, setTheme } = useTheme()
  const resolvedTheme = theme === "light" ? "light" : "dark"

  const handleLocaleChange = (value: string) => {
    if ((value !== "en" && value !== "id") || value === locale) {
      return
    }
    const nextLocale = value as Locale
    setLocale(nextLocale)
    toast.success(
      nextLocale === "en"
        ? UI_COPY.toasts.localeEn.en
        : UI_COPY.toasts.localeId.id
    )
  }

  const handleThemeChange = (value: string) => {
    if ((value !== "dark" && value !== "light") || value === resolvedTheme) {
      return
    }
    setTheme(value)
    toast.success(
      value === "dark" ? t(UI_COPY.toasts.themeDark) : t(UI_COPY.toasts.themeLight)
    )
  }

  return (
    <div className="flex items-center gap-2">
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="flex items-center gap-1.5">
            <GlobeIcon className="hidden size-3.5 text-muted-foreground md:block" />
            <ToggleGroup
              type="single"
              variant="outline"
              size="sm"
              spacing={0}
              value={locale}
              onValueChange={handleLocaleChange}
              aria-label={t(UI_COPY.languageLabel)}
            >
              <ToggleGroupItem
                value="en"
                aria-label="English"
                className="px-2.5 text-xs font-semibold"
              >
                EN
              </ToggleGroupItem>
              <ToggleGroupItem
                value="id"
                aria-label="Bahasa Indonesia"
                className="px-2.5 text-xs font-semibold"
              >
                ID
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          {locale === "en"
            ? "Active language: English (click ID for Bahasa Indonesia)"
            : "Bahasa aktif: Indonesia (klik EN untuk English)"}
        </TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <div className="flex items-center">
            <ToggleGroup
              type="single"
              variant="outline"
              size="sm"
              spacing={0}
              value={resolvedTheme}
              onValueChange={handleThemeChange}
              aria-label={t(UI_COPY.themeLabel)}
            >
              <ToggleGroupItem
                value="dark"
                aria-label={t(UI_COPY.darkMode)}
                className="gap-1.5 px-2 sm:px-2.5"
              >
                <MoonIcon />
                <span className="hidden text-xs font-semibold sm:inline">
                  {t(UI_COPY.darkMode)}
                </span>
              </ToggleGroupItem>
              <ToggleGroupItem
                value="light"
                aria-label={t(UI_COPY.lightMode)}
                className="gap-1.5 px-2 sm:px-2.5"
              >
                <SunIcon />
                <span className="hidden text-xs font-semibold sm:inline">
                  {t(UI_COPY.lightMode)}
                </span>
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
        </TooltipTrigger>
        <TooltipContent>
          {resolvedTheme === "dark"
            ? t(UI_COPY.themeTooltips.darkActive)
            : t(UI_COPY.themeTooltips.lightActive)}
        </TooltipContent>
      </Tooltip>
    </div>
  )
}
