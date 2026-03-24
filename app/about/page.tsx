"use client"

import { BookOpen, Users, MapPin, Library } from "lucide-react"
import { I18nProvider, useI18n } from "@/components/i18n-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent } from "@/components/ui/card"

function AboutPage() {
  const { t } = useI18n()

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border bg-muted/30 py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="mb-4 font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              {t("about.title")}
            </h1>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                {t("about.description")}
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                {t("about.goal")}
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              <Card>
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Users className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-foreground">{t("nav.authors")}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {t("authors.subtitle")}
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                    <BookOpen className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-foreground">{t("nav.works")}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {t("works.subtitle")}
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-chart-3/10">
                    <MapPin className="h-5 w-5 text-chart-3" />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-foreground">{t("nav.places")}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {t("places.subtitle")}
                    </p>
                  </div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="flex items-start gap-4 p-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-chart-4/10">
                    <Library className="h-5 w-5 text-chart-4" />
                  </div>
                  <div>
                    <h3 className="font-serif font-semibold text-foreground">{t("footer.library")}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {t("footer.address")}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}

export default function Page() {
  return (
    <I18nProvider>
      <AboutPage />
    </I18nProvider>
  )
}
