"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RichTextEditor } from "./rich-text-editor"

export interface LocalizedContent {
  ru: string
  kz: string
}

interface LocalizedEditorProps {
  value: LocalizedContent
  onChange: (value: LocalizedContent) => void
  placeholder?: { ru: string; kz: string }
  minHeight?: number
  className?: string
}

export function LocalizedEditor({
  value,
  onChange,
  placeholder,
  minHeight = 220,
  className,
}: LocalizedEditorProps) {
  return (
    <Tabs defaultValue="ru" className={className}>
      <TabsList className="w-fit">
        <TabsTrigger value="ru">RU — Русский</TabsTrigger>
        <TabsTrigger value="kz">KZ — Қазақша</TabsTrigger>
      </TabsList>

      <TabsContent value="ru" className="mt-2">
        <RichTextEditor
          content={value.ru}
          onChange={(html) => onChange({ ...value, ru: html })}
          placeholder={placeholder?.ru ?? "Начните вводить текст на русском..."}
          minHeight={minHeight}
        />
      </TabsContent>

      <TabsContent value="kz" className="mt-2">
        <RichTextEditor
          content={value.kz}
          onChange={(html) => onChange({ ...value, kz: html })}
          placeholder={placeholder?.kz ?? "Қазақша мәтін енгізіңіз..."}
          minHeight={minHeight}
        />
      </TabsContent>
    </Tabs>
  )
}
