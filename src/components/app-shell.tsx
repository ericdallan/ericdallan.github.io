import * as React from "react"
import { Link, NavLink, Outlet, useLocation } from "react-router-dom"
import { MapPinIcon, MoonIcon, SunIcon } from "lucide-react"
import { cn } from "cn"

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { useTheme } from "@/components/theme-provider"
import { useLanguage } from "@/context/language-context"
import { NAV_ITEMS } from "@/data/navigation"
import { PROFILE, UI_COPY } from "@/data/profile"
import type { Locale, NavItem } from "@/types/portfolio"

function resolveActiveNav(pathname: string): NavItem {
  if (pathname === "/") {
    return NAV_ITEMS[0]
  }
  return (
    NAV_ITEMS.find((item) => item.path !== "/" && pathname.startsWith(item.path)) ??
    NAV_ITEMS[0]
  )
}

function SidebarNavList() {
  const { pathname } = useLocation()
  const { t } = useLanguage()
  const { setOpenMobile } = useSidebar()
  const activeNav = resolveActiveNav(pathname)

  return (
    <SidebarMenu>
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon
        const isActive = item.id === activeNav.id

        return (
          <SidebarMenuItem key={item.id}>
            <SidebarMenuButton
              asChild
              isActive={isActive}
              tooltip={t(item.label)}
              onClick={() => setOpenMobile(false)}
            >
              <NavLink to={item.path}>
                <Icon />
                <span>{t(item.label)}</span>
              </NavLink>
            </SidebarMenuButton>
            <SidebarMenuBadge
              className={cn(
                "text-[11px] tabular-nums",
                item.isMonoMeta && "font-mono"
              )}
            >
              {t(item.meta)}
            </SidebarMenuBadge>
          </SidebarMenuItem>
        )
      })}
    </SidebarMenu>
  )
}

function WorkspacePreferences() {
  const { locale, setLocale, t } = useLanguage()
  const { theme, setTheme } = useTheme()
  const resolvedTheme = theme === "light" ? "light" : "dark"

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          spacing={0}
          value={locale}
          onValueChange={(value) => {
            if (value === "en" || value === "id") {
              setLocale(value as Locale)
            }
          }}
          aria-label={t(UI_COPY.languageLabel)}
        >
          <ToggleGroupItem value="en" className="text-xs font-medium">
            EN
          </ToggleGroupItem>
          <ToggleGroupItem value="id" className="text-xs font-medium">
            ID
          </ToggleGroupItem>
        </ToggleGroup>

        <ToggleGroup
          type="single"
          variant="outline"
          size="sm"
          spacing={0}
          value={resolvedTheme}
          onValueChange={(value) => {
            if (value === "dark" || value === "light") {
              setTheme(value)
            }
          }}
          aria-label={t(UI_COPY.themeLabel)}
        >
          <ToggleGroupItem value="dark" aria-label={t(UI_COPY.darkMode)}>
            <MoonIcon />
          </ToggleGroupItem>
          <ToggleGroupItem value="light" aria-label={t(UI_COPY.lightMode)}>
            <SunIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
    </div>
  )
}

export function AppShell() {
  const { pathname } = useLocation()
  const { t } = useLanguage()
  const activeNav = resolveActiveNav(pathname)

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [pathname])

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader className="p-3">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" asChild>
                <Link to="/">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary font-mono text-xs font-semibold text-primary-foreground">
                    {PROFILE.initials}
                  </div>
                  <div className="flex flex-col gap-0.5 overflow-hidden leading-tight">
                    <span className="truncate text-sm font-semibold">
                      {PROFILE.shortName}
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                      {t(PROFILE.sidebarSubtitle)}
                    </span>
                  </div>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>

        <Separator />

        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarNavList />
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        <Separator />

        <SidebarFooter className="p-3 group-data-[collapsible=icon]:hidden">
          <WorkspacePreferences />
          <div className="flex items-center gap-1.5 pt-1 text-xs text-muted-foreground">
            <MapPinIcon className="size-3.5 shrink-0" />
            <span className="truncate">{PROFILE.location}</span>
          </div>
        </SidebarFooter>
      </Sidebar>

      <SidebarInset className="min-h-svh">
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between gap-4 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:px-6">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem className="hidden sm:inline-flex">
                  <BreadcrumbLink asChild>
                    <Link to="/">{t(UI_COPY.portfolioLabel)}</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden sm:inline-flex" />
                <BreadcrumbItem>
                  <BreadcrumbPage>{t(activeNav.label)}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-muted-foreground lg:inline">
              PT Niramas Utama · Bekasi, ID
            </span>
            <div className="md:hidden">
              <WorkspacePreferences />
            </div>
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 py-5 md:px-8 md:py-5">
          <div key={pathname} className="page-enter flex flex-1 flex-col">
            <Outlet />
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
