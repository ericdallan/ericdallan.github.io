import { COMMERCIAL_CASES } from "@/data/commercial"
import { ENTERPRISE_CASES } from "@/data/enterprise-cases"
import { NAV_ITEMS } from "@/data/navigation"
import type { Locale, NavItem } from "@/types/portfolio"

export interface RouteTrail {
  section: NavItem
  detail?: string
}

export function resolveActiveNav(pathname: string): NavItem {
  if (pathname === "/") {
    return NAV_ITEMS[0]
  }
  return (
    NAV_ITEMS.find((item) => item.path !== "/" && pathname.startsWith(item.path)) ??
    NAV_ITEMS[0]
  )
}

export function resolveRouteTrail(pathname: string, locale: Locale): RouteTrail {
  const section = resolveActiveNav(pathname)

  if (pathname === "/enterprise" || pathname.startsWith("/enterprise/")) {
    const slug = pathname.replace("/enterprise", "").replace(/^\//, "")
    const study =
      ENTERPRISE_CASES.find((item) => item.slug === slug) ?? ENTERPRISE_CASES[0]
    return {
      section,
      detail: `${study.code} · ${study.tabLabel[locale]}`,
    }
  }

  if (pathname.startsWith("/commercial/")) {
    const slug = pathname.replace("/commercial/", "")
    const study = COMMERCIAL_CASES.find((item) => item.slug === slug)
    if (study) {
      return {
        section,
        detail: `${study.code} · ${study.tabLabel[locale]}`,
      }
    }
  }

  return { section }
}
