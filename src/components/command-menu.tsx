import * as React from "react"
import { useNavigate } from "react-router-dom"
import {
  Building2Icon,
  CopyIcon,
  ExternalLinkIcon,
  FolderKanbanIcon,
  GlobeIcon,
  HeadphonesIcon,
  MoonIcon,
  PrinterIcon,
  SearchIcon,
  SkipForwardIcon,
  SunIcon,
} from "lucide-react"
import { toast } from "sonner"

import { useTheme } from "@/components/theme-provider"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/components/ui/command"
import { Kbd, KbdGroup } from "@/components/ui/kbd"
import { useLanguage } from "@/context/language-context"
import { useLofi } from "@/context/lofi-context"
import { COMMERCIAL_CASES, LIVE_DEMOS } from "@/data/commercial"
import { ENTERPRISE_CASES } from "@/data/enterprise-cases"
import { NAV_ITEMS } from "@/data/navigation"
import { PROFILE, UI_COPY } from "@/data/profile"

export function CommandMenu() {
  const [open, setOpen] = React.useState(false)
  const navigate = useNavigate()
  const { locale, setLocale, t } = useLanguage()
  const { currentTrack, isPlaying, togglePlay, nextTrack } = useLofi()
  const { theme, setTheme } = useTheme()
  const copy = UI_COPY.commandPalette
  const resolvedTheme = theme === "light" ? "light" : "dark"

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault()
        setOpen((prev) => !prev)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const runAction = (action: () => void) => {
    setOpen(false)
    action()
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      toast.success(t(UI_COPY.toasts.emailCopied))
    } catch {
      toast.error(t(UI_COPY.toasts.emailCopyFailed))
    }
  }

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={() => setOpen(true)}
        className="gap-2 text-muted-foreground hover:text-foreground"
        aria-label={t(copy.triggerLabel)}
      >
        <SearchIcon data-icon="inline-start" />
        <span className="hidden text-xs lg:inline">{t(copy.triggerLabel)}</span>
        <KbdGroup className="hidden lg:inline-flex">
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title={t(copy.dialogTitle)}
        description={t(copy.dialogDescription)}
      >
        <Command>
          <CommandInput placeholder={t(copy.placeholder)} />
          <CommandList>
            <CommandEmpty>{t(copy.empty)}</CommandEmpty>

            <CommandGroup heading={t(copy.groups.pages)}>
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <CommandItem
                    key={item.id}
                    onSelect={() => runAction(() => navigate(item.path))}
                  >
                    <Icon />
                    <span>{t(item.label)}</span>
                    <CommandShortcut>{t(item.meta)}</CommandShortcut>
                  </CommandItem>
                )
              })}
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading={t(copy.groups.enterprise)}>
              {ENTERPRISE_CASES.map((study) => (
                <CommandItem
                  key={study.slug}
                  value={`${study.code} ${study.tabLabel[locale]} ${study.title[locale]}`}
                  onSelect={() =>
                    runAction(() => navigate(`/enterprise/${study.slug}`))
                  }
                >
                  <Building2Icon />
                  <span>{t(study.title)}</span>
                  <CommandShortcut className="font-mono">
                    {study.code}
                  </CommandShortcut>
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading={t(copy.groups.commercial)}>
              {LIVE_DEMOS.map((demo) => (
                <CommandItem
                  key={demo.id}
                  value={`${demo.title[locale]} ${demo.urlLabel[locale]}`}
                  onSelect={() =>
                    runAction(() =>
                      window.open(demo.href, "_blank", "noopener,noreferrer")
                    )
                  }
                >
                  <ExternalLinkIcon />
                  <span>{t(demo.title)}</span>
                  <CommandShortcut className="font-mono">
                    {t(demo.urlLabel)}
                  </CommandShortcut>
                </CommandItem>
              ))}
              {COMMERCIAL_CASES.map((study) => (
                <CommandItem
                  key={study.slug}
                  value={`${study.code} ${study.tabLabel[locale]} ${study.title[locale]}`}
                  onSelect={() =>
                    runAction(() => navigate(`/commercial/${study.slug}`))
                  }
                >
                  <FolderKanbanIcon />
                  <span>{t(study.title)}</span>
                  <CommandShortcut className="font-mono">
                    {study.code}
                  </CommandShortcut>
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandSeparator />

            <CommandGroup heading={t(copy.groups.actions)}>
              <CommandItem
                onSelect={() =>
                  runAction(() => {
                    window.setTimeout(() => window.print(), 120)
                  })
                }
              >
                <PrinterIcon />
                <span>{t(copy.actions.printCv)}</span>
                <CommandShortcut>PDF</CommandShortcut>
              </CommandItem>
              <CommandItem onSelect={() => runAction(() => void copyEmail())}>
                <CopyIcon />
                <span>{t(copy.actions.copyEmail)}</span>
                <CommandShortcut className="font-mono">
                  {PROFILE.email}
                </CommandShortcut>
              </CommandItem>
              <CommandItem onSelect={() => runAction(() => togglePlay())}>
                <HeadphonesIcon />
                <span>
                  {t(copy.actions.lofiToggle)} — {currentTrack.title}
                </span>
                <CommandShortcut>
                  {isPlaying
                    ? t(UI_COPY.lofiPlayer.playing)
                    : t(UI_COPY.lofiPlayer.paused)}
                </CommandShortcut>
              </CommandItem>
              <CommandItem onSelect={() => runAction(() => nextTrack())}>
                <SkipForwardIcon />
                <span>{t(copy.actions.lofiNext)}</span>
              </CommandItem>
              <CommandItem
                onSelect={() =>
                  runAction(() => {
                    const nextLocale = locale === "en" ? "id" : "en"
                    setLocale(nextLocale)
                    toast.success(
                      nextLocale === "en"
                        ? UI_COPY.toasts.localeEn.en
                        : UI_COPY.toasts.localeId.id
                    )
                  })
                }
              >
                <GlobeIcon />
                <span>
                  {locale === "en"
                    ? "Switch to Bahasa Indonesia (ID)"
                    : "Switch to English (EN)"}
                </span>
              </CommandItem>
              <CommandItem
                onSelect={() =>
                  runAction(() => {
                    const nextTheme =
                      resolvedTheme === "dark" ? "light" : "dark"
                    setTheme(nextTheme)
                    toast.success(
                      nextTheme === "dark"
                        ? t(UI_COPY.toasts.themeDark)
                        : t(UI_COPY.toasts.themeLight)
                    )
                  })
                }
              >
                {resolvedTheme === "dark" ? <SunIcon /> : <MoonIcon />}
                <span>
                  {resolvedTheme === "dark"
                    ? t(UI_COPY.themeTooltips.switchLight)
                    : t(UI_COPY.themeTooltips.switchDark)}
                </span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  )
}
