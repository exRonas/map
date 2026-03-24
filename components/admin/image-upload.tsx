"use client"

import { useRef, useCallback } from "react"
import { Upload, X, User, Landmark } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ImageUploadProps {
  value: string | null
  onChange: (base64: string | null) => void
  variant?: "author" | "place" | "work"
  className?: string
}

export function ImageUpload({
  value,
  onChange,
  variant = "author",
  className,
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFile = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (!file) return
      const reader = new FileReader()
      reader.onload = (ev) => onChange(ev.target?.result as string)
      reader.readAsDataURL(file)
      e.target.value = ""
    },
    [onChange]
  )

  const PlaceholderIcon = variant === "place" ? Landmark : User

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <div
        className={cn(
          "relative overflow-hidden rounded-xl border-2 border-dashed border-border bg-muted/30",
          "flex items-center justify-center cursor-pointer hover:bg-muted/50 transition-colors",
          variant === "author" ? "h-32 w-32" : "h-40 w-full max-w-xs"
        )}
        onClick={() => inputRef.current?.click()}
      >
        {value ? (
          <img
            src={value}
            alt="preview"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-muted-foreground/60">
            <PlaceholderIcon className="h-10 w-10" />
            <span className="text-xs text-center px-2">Нажмите для загрузки</span>
          </div>
        )}

        {value && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onChange(null)
            }}
            className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-background/90 shadow hover:bg-background"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => inputRef.current?.click()}
        className="gap-1.5"
      >
        <Upload className="h-3.5 w-3.5" />
        {value ? "Заменить" : "Загрузить фото"}
      </Button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />
    </div>
  )
}
