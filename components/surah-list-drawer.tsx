"use client"

import { useMemo, useState } from "react"
import { Search, X } from "lucide-react"
import { useSurahList } from "@/lib/use-quran"
import { turkishSurahShort } from "@/lib/surah-names-tr"

export function SurahListDrawer({
  open,
  currentSurah,
  onSelect,
  onClose,
}: {
  open: boolean
  currentSurah: number
  onSelect: (n: number) => void
  onClose: () => void
}) {
  const { surahs, error, isLoading } = useSurahList()
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    if (!surahs) return []
    const q = query.trim().toLocaleLowerCase("tr")
    if (!q) return surahs
    return surahs.filter(
      (s) =>
        turkishSurahShort(s.number).toLocaleLowerCase("tr").includes(q) ||
        String(s.number).includes(q),
    )
  }, [surahs, query])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 mx-auto flex w-full max-w-md flex-col bg-background">
      <header className="flex items-center gap-3 border-b border-border bg-card px-4 py-3">
        <div className="min-w-0 flex-1 leading-tight">
          <p className="font-semibold text-foreground">Sure Listesi</p>
          <p className="text-xs text-muted-foreground">114 sure</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Kapat"
          className="flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      <div className="border-b border-border bg-card px-4 pb-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Sure ara..."
            aria-label="Sure ara"
            className="w-full rounded-2xl border border-border bg-background py-2.5 pl-9 pr-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3">
        {error ? (
          <div className="rounded-2xl border border-border bg-card px-6 py-10 text-center text-sm text-muted-foreground">
            Sure listesi yüklenemedi.
          </div>
        ) : isLoading || !surahs ? (
          <div className="flex flex-col gap-2">
            {Array.from({ length: 10 }).map((_, i) => (
              <div key={i} className="h-14 animate-pulse rounded-2xl bg-muted" />
            ))}
          </div>
        ) : (
          <ul className="flex flex-col gap-2">
            {filtered.map((s) => {
              const active = s.number === currentSurah
              return (
                <li key={s.number}>
                  <button
                    type="button"
                    onClick={() => onSelect(s.number)}
                    className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition-colors ${
                      active
                        ? "border-primary bg-primary/5"
                        : "border-border bg-card hover:bg-secondary"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-semibold ${
                          active
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-primary"
                        }`}
                      >
                        {s.number}
                      </span>
                      <div className="leading-tight">
                        <p className="font-medium text-foreground">
                          {turkishSurahShort(s.number)} Sûresi
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {s.revelationType === "Meccan" ? "Mekki" : "Medeni"} ·{" "}
                          {s.numberOfAyahs} ayet
                        </p>
                      </div>
                    </div>
                    <span
                      className="font-arabic text-xl text-foreground"
                      dir="rtl"
                    >
                      {s.name}
                    </span>
                  </button>
                </li>
              )
            })}
            {filtered.length === 0 && (
              <li className="rounded-2xl border border-border bg-card px-6 py-10 text-center text-sm text-muted-foreground">
                Sonuç bulunamadı.
              </li>
            )}
          </ul>
        )}
      </div>
    </div>
  )
}
