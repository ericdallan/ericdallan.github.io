import * as React from "react"
import { Link, NavLink, Outlet, useLocation } from "react-router-dom"
import {
  MapPinIcon,
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
} from "lucide-react"
import { cn } from "cn"

import { CommandMenu } from "@/components/command-menu"
import {
  NavbarNowPlayingPill,
  SidebarLofiPlayer,
} from "@/components/lofi-player"
import { WorkspaceControls } from "@/components/workspace-controls"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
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
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { useLanguage } from "@/context/language-context"
import { NAV_ITEMS } from "@/data/navigation"
import { PROFILE, UI_COPY } from "@/data/profile"
import { resolveActiveNav, resolveRouteTrail } from "@/lib/route-breadcrumbs"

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
              className={cn(
                isActive &&
                  "bg-sidebar-accent font-medium text-sidebar-accent-foreground [&>svg]:text-brand"
              )}
            >
              <NavLink to={item.path}>
                <Icon />
                <span>{t(item.label)}</span>
              </NavLink>
            </SidebarMenuButton>
            <SidebarMenuBadge
              className={cn(
                "text-[11px] tabular-nums",
                item.isMonoMeta && "font-mono",
                isActive && "text-brand"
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

function SidebarToggleButton() {
  const { locale } = useLanguage()
  const { state, isMobile, openMobile, toggleSidebar } = useSidebar()
  const isExpanded = isMobile ? openMobile : state === "expanded"

  const label = isExpanded
    ? locale === "en"
      ? "Collapse sidebar"
      : "Kecilkan sidebar"
    : locale === "en"
      ? "Expand sidebar"
      : "Perlebar sidebar"

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="outline"
          size="icon-sm"
          onClick={toggleSidebar}
          aria-label={label}
          className="-ml-1 shrink-0 hover:border-brand-border hover:text-brand"
        >
          {isExpanded ? <PanelLeftCloseIcon /> : <PanelLeftOpenIcon />}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="bottom" align="start" className="flex items-center gap-2">
        <span>{label}</span>
        {!isMobile && (
          <kbd className="rounded border border-border/60 bg-background/20 px-1 py-0.5 font-mono text-[10px]">
            Ctrl+B
          </kbd>
        )}
      </TooltipContent>
    </Tooltip>
  )
}

export function AppShell() {
  const { pathname } = useLocation()
  const { locale, t } = useLanguage()
  const trail = resolveRouteTrail(pathname, locale)

  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [pathname])

  return (
    <SidebarProvider className="print:hidden">
      <Sidebar collapsible="icon" className="z-30">
        <SidebarHeader className="p-3 group-data-[collapsible=icon]:p-2">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                size="lg"
                asChild
                tooltip={PROFILE.fullName}
                className="group-data-[collapsible=icon]:justify-center"
              >
                <Link to="/">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary font-mono text-xs font-semibold text-primary-foreground ring-1 ring-brand-border">
                    {PROFILE.initials}
                  </div>
                  <div className="flex flex-col gap-0.5 overflow-hidden leading-tight group-data-[collapsible=icon]:hidden">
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

        <SidebarFooter className="flex flex-col gap-2 p-3 group-data-[collapsible=icon]:p-2">
          <SidebarLofiPlayer />
          <div className="flex flex-col gap-1 rounded-lg border border-brand-border bg-brand-soft/60 px-2.5 py-2 group-data-[collapsible=icon]:hidden">
            <div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full bg-status-live"
              />
              <span className="truncate">PT Niramas Utama</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <MapPinIcon className="size-3 shrink-0" />
              <span className="truncate">{PROFILE.location}</span>
            </div>
          </div>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <SidebarInset className="min-h-svh">
        <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center justify-between gap-3 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/80 md:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <SidebarToggleButton />
            <Separator orientation="vertical" className="h-4 shrink-0" />
            <Breadcrumb className="min-w-0">
              <BreadcrumbList className="flex-nowrap">
                <BreadcrumbItem className="hidden sm:inline-flex">
                  <BreadcrumbLink asChild>
                    <Link to="/">{t(UI_COPY.portfolioLabel)}</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="hidden sm:inline-flex" />
                {trail.detail ? (
                  <>
                    <BreadcrumbItem className="hidden md:inline-flex">
                      <BreadcrumbLink asChild>
                        <Link to={trail.section.path}>
                          {t(trail.section.label)}
                        </Link>
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator className="hidden md:inline-flex" />
                    <BreadcrumbItem className="min-w-0">
                      <BreadcrumbPage className="truncate font-medium">
                        {trail.detail}
                      </BreadcrumbPage>
                    </BreadcrumbItem>
                  </>
                ) : (
                  <BreadcrumbItem className="min-w-0">
                    <BreadcrumbPage className="truncate">
                      {t(trail.section.label)}
                    </BreadcrumbPage>
                  </BreadcrumbItem>
                )}
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <NavbarNowPlayingPill />
            <CommandMenu />
            <Separator orientation="vertical" className="hidden h-4 sm:block" />
            <WorkspaceControls />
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
