"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BarChart3,
  BookOpen,
  LogOut,
  MapPin,
  Users,
  Landmark,
  LayoutDashboard,
  Menu,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { I18nProvider, useI18n } from "@/components/i18n-provider"
import { cn } from "@/lib/utils"
import { useState, useEffect } from "react"

const navItems = [
  { href: "/admin", labelKey: "admin.dashboard", icon: LayoutDashboard },
  { href: "/admin/authors", labelKey: "admin.authors", icon: Users },
  { href: "/admin/works", labelKey: "admin.works", icon: BookOpen },
  { href: "/admin/places", labelKey: "admin.places", icon: Landmark },
  { href: "/admin/statistics", labelKey: "admin.statistics", icon: BarChart3 },
  { href: "/admin/users", labelKey: "admin.users", icon: Users },
]

function SidebarNav() {
  const pathname = usePathname()
  const { t } = useI18n()

  return (
    <nav className="flex-1 space-y-1 p-4">
      {navItems.map((item) => {
        const isActive =
          pathname === item.href ||
          (item.href !== "/admin" && pathname.startsWith(item.href))

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
              isActive
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            )}
          >
            <item.icon className="h-5 w-5 shrink-0" />
            {t(item.labelKey)}
          </Link>
        )
      })}
    </nav>
  )
}

function AdminLayoutContent({ children }: { children: ReactNode }) {
  const { t, language, setLanguage } = useI18n()
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    if (pathname !== "/admin/login") {
      fetch("/api/auth/me").then(r => {
        if (!r.ok) window.location.href = "/admin/login"
      }).catch(() => {})
    }
  }, [pathname])

  return (
    <div className="flex min-h-screen">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 flex-col border-r border-border bg-sidebar lg:flex">
        <div className="flex h-16 items-center gap-3 border-b border-sidebar-border px-6">
          <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-sidebar-primary">
            <BookOpen className="h-4 w-4 text-sidebar-primary-foreground" />
          </div>
          <p className="font-serif text-sm font-semibold text-sidebar-foreground">
            {t("admin.dashboard")}
          </p>
        </div>

        <SidebarNav />

        <div className="border-t border-sidebar-border p-4 space-y-2">
          <div className="flex items-center rounded-sm border border-sidebar-border">
            <button
              onClick={() => setLanguage("ru")}
              className={cn(
                "flex-1 px-3 py-1.5 text-xs font-medium transition-colors",
                language === "ru"
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground/70"
              )}
            >
              RU
            </button>
            <button
              onClick={() => setLanguage("kz")}
              className={cn(
                "flex-1 px-3 py-1.5 text-xs font-medium transition-colors",
                language === "kz"
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground/70"
              )}
            >
              KZ
            </button>
          </div>
          <Button
            asChild
            variant="ghost"
            className="w-full justify-start gap-3 text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            <Link href="/">
              <LogOut className="h-5 w-5" />
              {t("admin.backToSite")}
            </Link>
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-destructive/80 hover:bg-destructive/10 hover:text-destructive"
            onClick={async () => {
              await fetch("/api/auth/logout", { method: "POST" })
              window.location.href = "/admin/login"
            }}
          >
            <LogOut className="h-5 w-5" />
            Выйти
          </Button>
        </div>
      </aside>

      {/* Mobile header */}
      <div className="fixed top-0 left-0 right-0 z-50 flex h-14 items-center gap-3 border-b border-border bg-background px-4 lg:hidden">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon-sm">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <SheetTitle className="sr-only">{t("admin.dashboard")}</SheetTitle>
            <div className="flex h-14 items-center gap-3 border-b border-border px-6">
              <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-primary">
                <BookOpen className="h-4 w-4 text-primary-foreground" />
              </div>
              <p className="font-serif text-sm font-semibold">{t("admin.dashboard")}</p>
            </div>
            <div onClick={() => setMobileOpen(false)}>
              <SidebarNav />
            </div>
          </SheetContent>
        </Sheet>
        <p className="font-serif text-sm font-semibold">{t("admin.dashboard")}</p>
      </div>

      {/* Main content */}
      <main className="flex-1 bg-background lg:ml-64">
        <div className="mx-auto max-w-6xl px-4 py-8 pt-20 lg:px-6 lg:pt-8">{children}</div>
      </main>
    </div>
  )
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <I18nProvider>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </I18nProvider>
  )
}
