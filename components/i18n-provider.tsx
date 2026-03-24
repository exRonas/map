"use client"

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react"
import type { Language } from "@/lib/types"
import { translations } from "@/lib/i18n/translations"

interface I18nContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  highContrast: boolean
  toggleHighContrast: () => void
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLang] = useState<Language>("ru")
  const [highContrast, setHighContrast] = useState(false)

  useEffect(() => {
    const savedLang = localStorage.getItem("language") as Language
    const savedContrast = localStorage.getItem("highContrast")
    if (savedLang === "ru" || savedLang === "kz") setLang(savedLang)
    if (savedContrast === "true") {
      setHighContrast(true)
      document.documentElement.classList.add("high-contrast")
    }
  }, [])

  const setLanguage = useCallback((lang: Language) => {
    setLang(lang)
    localStorage.setItem("language", lang)
    document.documentElement.lang = lang
  }, [])

  const toggleHighContrast = useCallback(() => {
    setHighContrast((prev) => {
      const next = !prev
      localStorage.setItem("highContrast", String(next))
      document.documentElement.classList.toggle("high-contrast", next)
      return next
    })
  }, [])

  const t = useCallback(
    (key: string): string => translations[language][key] || translations.ru[key] || key,
    [language]
  )

  return (
    <I18nContext.Provider value={{ language, setLanguage, t, highContrast, toggleHighContrast }}>
      {children}
    </I18nContext.Provider>
  )
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error("useI18n must be used within I18nProvider")
  return ctx
}
