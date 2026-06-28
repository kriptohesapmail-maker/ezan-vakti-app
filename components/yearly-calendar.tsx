"use client"

import { useState } from "react"
import { useYearTimes } from "@/lib/use-prayer-times"
import { getReligiousDayForDate } from "@/lib/religious-days"
import { Star, ChevronDown, ChevronUp } from "lucide-react"

const months = [
  "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
  "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
]

export function YearlyCalendar({ city, district }: { city: string; district?: string }) {
  const [expandedMonth, setExpandedMonth] = useState(new Date().getMonth())
  const { days, error, isLoading } = useYearTimes(city, district)

  if (!days) {
    return (
      <section className="flex flex-col gap-5 pt-2">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Yıllık Takvim</h2>
          <p className="text-sm text-muted-foreground">{city}</p>
        </div>
        {isLoading && (
          <div className="flex flex-col gap-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="h-32 animate-pulse rounded-2xl bg-muted" />
            ))}
          </div>
        )}
        {error && (
          <div className="rounded-2xl border border-border bg-card px-6 py-10 text-center text-sm text-muted-foreground">
            Takvim yüklenemedi. Lütfen tekrar deneyin.
          </div>
        )}
      </section>
    )
  }

  // Aylara göre grupla
  const daysByMonth = months.map((_, monthIndex) => {
    return days.filter(d => d.date.getMonth() === monthIndex)
  })

  return (
    <section className="flex flex-col gap-5 pt-2">
      <div>
        <h2 className="text-lg font-semibold text-foreground">Yıllık Takvim</h2>
        <p className="text-sm text-muted-foreground">{district ? `${city} / ${district}` : city}</p>
      </div>

      <div className="flex flex-col gap-3">
        {daysByMonth.map((monthDays, monthIndex) => {
          const isExpanded = expandedMonth === monthIndex
          const religiousDaysInMonth = monthDays
            .map(d => getReligiousDayForDate(d.date))
            .filter(Boolean)

          return (
            <div key={monthIndex} className="overflow-hidden rounded-2xl border border-border bg-card">
              <button
                type="button"
                onClick={() => setExpandedMonth(isExpanded ? -1 : monthIndex)}
                className="flex w-full items-center justify-between px-4 py-3.5 transition-colors hover:bg-secondary"
              >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-foreground">
                    {months[monthIndex]}
                  </span>
                  {religiousDaysInMonth.length > 0 && (
                    <div className="flex items-center gap-1 text-xs text-accent">
                      <Star className="h-3 w-3 fill-accent" />
                      <span>{religiousDaysInMonth.length} dini gün</span>
                    </div>
                  )}
                </div>
                {isExpanded ? (
                  <ChevronUp className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                )}
              </button>

              {isExpanded && (
                <div className="border-t border-border">
                  {monthDays.map((day) => {
                    const religiousDay = getReligiousDayForDate(day.date)
                    return (
                      <div
                        key={day.date.toISOString()}
                        className={`flex items-start gap-3 px-4 py-2.5 ${
                          religiousDay ? "bg-accent/5" : ""
                        }`}
                      >
                        <div className="flex min-w-16 flex-col items-center">
                          <span className="text-xs text-muted-foreground">
                            {day.date.toLocaleDateString("tr-TR", { weekday: "short" })}
                          </span>
                          <span className="text-sm font-semibold tabular-nums text-foreground">
                            {day.date.getDate()}
                          </span>
                        </div>
                        <div className="flex flex-1 flex-col gap-1">
                          {religiousDay && (
                            <div className="flex items-center gap-1.5 text-xs text-accent">
                              <Star className="h-3 w-3 fill-accent" />
                              <span className="font-medium">{religiousDay.name}</span>
                            </div>
                          )}
                          <div className="flex flex-wrap gap-2 text-xs">
                            {day.prayers.map((p) => (
                              <span key={p.key} className="text-muted-foreground">
                                <span className="font-medium">{p.name}:</span> {p.time}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
