"use client"

import Link from "next/link"
import { MapPin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { I18nProvider, useI18n } from "@/components/i18n-provider"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { regions } from "@/lib/mock-data"

function AboutRegionPage() {
  const { language, t } = useI18n()

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="border-b border-border bg-muted/30 py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h1 className="mb-4 font-serif text-3xl font-bold leading-tight text-foreground sm:text-4xl">
              {t("nav.aboutRegion")}
            </h1>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none mb-10">
              <p className="text-lg text-muted-foreground leading-relaxed">
                {language === "ru"
                  ? "Павлодарская область — регион на северо-востоке Казахстана, расположенный в бассейне реки Иртыш. Область богата литературным наследием, связанным с выдающимися писателями и поэтами казахской и русской литературы."
                  : "Павлодар облысы — Қазақстанның солтүстік-шығысында, Ертіс өзенінің алабында орналасқан өңір. Облыс қазақ және орыс әдебиетінің көрнекті жазушылары мен ақындарымен байланысты бай әдеби мұраға ие."}
              </p>
            </div>

            <h2 className="mb-4 font-serif text-2xl font-bold text-foreground">{t("nav.geoIndex")}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {regions.map((region) => (
                <Link key={region.id} href={`/region/${region.slug}`}>
                  <Card className="cursor-pointer transition-shadow hover:shadow-md py-0">
                    <CardContent className="flex items-center gap-3 p-4">
                      <MapPin className="h-4 w-4 text-primary shrink-0" />
                      <span className="text-sm font-medium text-foreground">
                        {region.name[language]}
                      </span>
                      <Badge variant="outline" className="ml-auto text-xs">
                        {region.type === "city" ? (language === "ru" ? "город" : "қала") : (language === "ru" ? "район" : "аудан")}
                      </Badge>
                    </CardContent>
                  </Card>
                </Link>
              ))}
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
      <AboutRegionPage />
    </I18nProvider>
  )
}
