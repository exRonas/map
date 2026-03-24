"use client"

import Link from "next/link"
import { useState } from "react"
import { BookOpen, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet"
import { useI18n } from "@/components/i18n-provider"
import { cn } from "@/lib/utils"

const topNavKeys = [
  { href: "/about-region", labelKey: "nav.aboutRegion" },
  { href: "/geo-index", labelKey: "nav.geoIndex" },
]

const mainNavKeys = [
  { href: "/", labelKey: "nav.home" },
  { href: "/about", labelKey: "nav.about" },
  { href: "/authors", labelKey: "nav.authors" },
  { href: "/works", labelKey: "nav.works" },
  { href: "/places", labelKey: "nav.places" },
]

const sideNavKeys = [
  { href: "/authors?category=localHistorians", labelKey: "nav.localHistorians" },
  { href: "/authors?category=youngCreativity", labelKey: "nav.youngCreativity" },
  { href: "/authors?category=writersUnion", labelKey: "nav.writersUnion" },
  { href: "/authors?category=literaryAssociations", labelKey: "nav.literaryAssociations" },
]

export function SiteHeader() {
  const { highContrast, toggleHighContrast, language, setLanguage, t } = useI18n()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      {/* Top bar */}
      <div className="border-b border-border bg-muted/30">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <nav className="hidden items-center gap-4 sm:flex">
            {topNavKeys.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {t(item.labelKey)}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2 ml-auto">
            <div className="flex items-center rounded-sm border border-border">
              <button
                onClick={() => setLanguage("ru")}
                className={cn(
                  "px-2.5 py-1 text-xs font-medium transition-colors",
                  language === "ru"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
                aria-label="Русский язык"
              >
                RU
              </button>
              <button
                onClick={() => setLanguage("kz")}
                className={cn(
                  "px-2.5 py-1 text-xs font-medium transition-colors",
                  language === "kz"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
                aria-label="Қазақ тілі"
              >
                KZ
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-primary">
            <BookOpen className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="hidden sm:block">
            <h1 className="font-serif text-lg font-semibold leading-tight text-foreground">
              {t("site.title")}
            </h1>
            <p className="text-xs text-muted-foreground">{t("site.subtitle")}</p>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {mainNavKeys.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {t(item.labelKey)}
            </Link>
          ))}
        </nav>

        {/* Mobile menu */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">{t("nav.menu")}</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 p-0">
            <SheetTitle className="sr-only">{t("nav.menu")}</SheetTitle>
            <div className="flex h-16 items-center gap-3 border-b border-border px-6">
              <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-primary">
                <BookOpen className="h-4 w-4 text-primary-foreground" />
              </div>
              <p className="font-serif text-sm font-semibold">{t("site.title")}</p>
            </div>
            <nav className="space-y-1 p-4">
              {mainNavKeys.map((item) => (
                <Link
                  key={item.href + item.labelKey}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {t(item.labelKey)}
                </Link>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
