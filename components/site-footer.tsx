"use client"

import Link from "next/link"
import { BookOpen, Settings } from "lucide-react"
import { useI18n } from "@/components/i18n-provider"

export function SiteFooter() {
  const { t } = useI18n()

  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-primary">
                <BookOpen className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <p className="font-serif text-sm font-medium text-foreground">{t("site.title")}</p>
                <p className="text-xs text-muted-foreground">{t("footer.library")}</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground">{t("footer.address")}</p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">{t("nav.catalog")}</h3>
            <ul className="space-y-2">
              <li><Link href="/authors" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{t("nav.authors")}</Link></li>
              <li><Link href="/works" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{t("nav.works")}</Link></li>
              <li><Link href="/places" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{t("nav.places")}</Link></li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">{t("nav.about")}</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{t("nav.about")}</Link></li>
            </ul>
          </div>

          {/* Sections */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-foreground">{t("nav.map")}</h3>
            <ul className="space-y-2">
              <li><Link href="/geo-index" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{t("nav.geoIndex")}</Link></li>
              <li><Link href="/about-region" className="text-xs text-muted-foreground hover:text-foreground transition-colors">{t("nav.aboutRegion")}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {t("footer.library")}. {t("footer.copyright")}.
          </p>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground/50 transition-colors hover:text-muted-foreground"
          >
            <Settings className="h-3 w-3" />
            {t("admin.dashboard")}
          </Link>
        </div>
      </div>
    </footer>
  )
}
