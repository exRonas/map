"use client"

import { useState, useRef, useEffect } from "react"
import { Plus, X, Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export interface PickableEntity {
  id: string
  label: string
  sublabel?: string
}

interface EntityPickerProps {
  type: "works" | "places" | "authors"
  selectedIds: string[]
  onChange: (ids: string[]) => void
  placeholder?: string
  emptyLabel?: string
  className?: string
}

export function EntityPicker({
  type,
  selectedIds,
  onChange,
  placeholder = "Найти и добавить...",
  emptyLabel = "Ничего не выбрано",
  className,
}: EntityPickerProps) {
  const [search, setSearch] = useState("")
  const [open, setOpen] = useState(false)
  const [allEntities, setAllEntities] = useState<PickableEntity[]>([])
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    fetch(`/api/${type}`)
      .then(r => r.json())
      .then(data => {
        const mapped = data.map((item: any) => ({
          id: item.id,
          label: item.title_ru || item.name_ru || "Без названия",
          sublabel: item.year ? `${item.year} г.` : undefined
        }))
        setAllEntities(mapped)
      })
      .catch(() => {})
  }, [type])

  const selected = allEntities.filter((e) => selectedIds.includes(e.id))
  const available = allEntities.filter(
    (e) =>
      !selectedIds.includes(e.id) &&
      (e.label.toLowerCase().includes(search.toLowerCase()) ||
        (e.sublabel ?? "").toLowerCase().includes(search.toLowerCase()))
  )

  const add = (id: string) => {
    onChange([...selectedIds, id])
    setSearch("")
    setOpen(false)
  }

  const remove = (id: string) => {
    onChange(selectedIds.filter((s) => s !== id))
  }

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [])

  return (
    <div className={cn("space-y-2", className)} ref={containerRef}>
      {/* Selected items */}
      <div className="flex flex-wrap gap-1.5 min-h-[28px]">
        {selected.length === 0 ? (
          <span className="text-sm text-muted-foreground">{emptyLabel}</span>
        ) : (
          selected.map((e) => (
            <Badge key={e.id} variant="secondary" className="gap-1 pr-1 h-7">
              <span>{e.label}</span>
              <button
                type="button"
                onClick={() => remove(e.id)}
                className="ml-0.5 flex h-4 w-4 items-center justify-center rounded-sm hover:bg-muted-foreground/20"
              >
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))
        )}
      </div>

      {/* Search input */}
      <div className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder={placeholder}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value)
              setOpen(true)
            }}
            onFocus={() => setOpen(true)}
            className="pl-10"
          />
        </div>

        {open && (search || available.length > 0) && (
          <div className="absolute z-50 mt-1 w-full rounded-lg border border-border bg-popover shadow-lg">
            {available.length === 0 ? (
              <div className="px-3 py-2 text-sm text-muted-foreground">
                {search ? "Ничего не найдено" : "Все уже добавлены"}
              </div>
            ) : (
              available.slice(0, 8).map((e) => (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => add(e.id)}
                  className="flex w-full items-center gap-2 px-3 py-2 text-sm hover:bg-muted text-left transition-colors"
                >
                  <Plus className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <div>
                    <span className="font-medium">{e.label}</span>
                    {e.sublabel && (
                      <span className="ml-2 text-xs text-muted-foreground">
                        {e.sublabel}
                      </span>
                    )}
                  </div>
                </button>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}
