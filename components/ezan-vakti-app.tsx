"use client"

import { useEffect, useMemo, useState } from "react"
import {
  BookOpen,
  CalendarDays,
  Compass,
  MapPin,
  Moon,
  Settings,
  Sun,
  Bot,
} from "lucide-react"
import { cities, getActiveAndNext, type City } from "@/lib/prayer-data"
import { useTodayTimes } from "@/lib/use-prayer-times"
import { useWeather } from "@/lib/use-weather"
import { useServiceWorker, requestNotificationPermission, schedulePrayerNotification } from "@/lib/use-service-worker"
import { CityPicker } from "@/components/city-picker"
import { NextPrayerHero } from "@/components/next-prayer-hero"
import { PrayerList } from "@/components/prayer-list"
import { WeeklyCalendar } from "@/components/weekly-calendar"
import { QiblaCompass } from "@/components/qibla-compass"
import { NotificationSettings } from "@/components/notification-settings"
import { QuranView } from "@/components/quran-view"
import { DailyContent } from "@/components/daily-content"
import { AIAssistant } from "@/components/ai-assistant"

type Tab = "bugun" | "takvim" | "kible" | "kuran" | "ai" | "ayarlar"

const tabs: { key: Tab; label: string; icon: typeof Sun }[] = [
  { key: "bugun", label: "Bugün", icon: Sun },
  { key: "takvim", label: "Takvim", icon: CalendarDays },
  { key: "kible", label: "Kıble", icon: Compass },
  { key: "kuran", label: "Kuran", icon: BookOpen },
  { key: "ai", label: "AI", icon: Bot },
  { key: "ayarlar", label: "Ayarlar", icon: Settings },
]

export function EzanVaktiApp() {
  const [city, setCity] = useState<City>("İstanbul")
  const [district, setDistrict] = useState<string | undefined>(undefined)
  const [pickerOpen, setPickerOpen] = useState(false)
  const [tab, setTab] = useState<Tab>("bugun")
  const [now, setNow] = useState(() => new Date())

  const { prayers, hijri, error, isLoading } = useTodayTimes(city, district)
  const { weather } = useWeather(city, district)

  // Service Worker ve bildirim izni
  useServiceWorker()

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  // Bildirim izni iste ve vakit bildirimlerini planla
  useEffect(() => {
    const requestPermission = async () => {
      const granted = await requestNotificationPermission()
      if (granted && prayers) {
        // Ayarlardan önceden hatırlat süresini al
        const preMinutesStr = localStorage.getItem("preMinutes")
        const preEnabled = localStorage.getItem("preNotificationEnabled")
        const preMinutes = preEnabled === "true" && preMinutesStr ? parseInt(preMinutesStr, 10) : undefined

        // Her vakit için bildirim planla
        prayers.forEach((prayer) => {
          schedulePrayerNotification(prayer.name, prayer.time, preMinutes)
        })
      }
    }

    requestPermission()
  }, [prayers])
  const nowMinutes = now.getHours() * 60 + now.getMinutes()
  const info = useMemo(
    () => (prayers ? getActiveAndNext(prayers, nowMinutes) : null),
    [prayers, nowMinutes],
  )

  const dateLabel = useMemo(
    () =>
      now.toLocaleDateString("tr-TR", {
        weekday: "long",
        day: "numeric",
        month: "long",
      }),
    [now],
  )

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-background">
      {/* Üst bar */}
      <header className="flex items-center justify-between px-5 pt-6 pb-2">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Moon className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold tracking-tight text-foreground">
              Ezan Vakti
            </p>
            <p className="text-xs text-muted-foreground capitalize">
              {hijri ? `${dateLabel} · ${hijri}` : dateLabel}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPickerOpen(true)}
          className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary whitespace-nowrap"
        >
          <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
          <span>{district ? `${city} / ${district}` : city}</span>
          {weather && (
            <span className="text-xs text-muted-foreground">
              {weather.icon} {weather.temp}°C
            </span>
          )}
        </button>
      </header>

      {/* İçerik */}
      <main className="flex-1 px-5 pb-28">
        {tab === "bugun" && (
          <div className="flex flex-col gap-5 pt-2">
            {error ? (
              <ErrorState />
            ) : isLoading || !prayers || !info ? (
              <LoadingState />
            ) : (
              <>
                <NextPrayerHero
                  next={info.next}
                  minutesUntilNext={info.minutesUntilNext}
                  now={now}
                />
                <PrayerList prayers={prayers} activeIndex={info.activeIndex} />
                <DailyContent />
              </>
            )}
          </div>
        )}

        {tab === "takvim" && <WeeklyCalendar city={city} district={district} />}

        {tab === "kible" && <QiblaCompass city={city} />}

        {tab === "kuran" && <QuranView />}

        {tab === "ai" && <AIAssistant />}

        {tab === "ayarlar" && (
          <NotificationSettings prayers={prayers} city={city} />
        )}
      </main>

      {/* Alt navigasyon */}
      <nav className="fixed inset-x-0 bottom-0 z-20 mx-auto w-full max-w-md border-t border-border bg-card/90 px-1 pb-[env(safe-area-inset-bottom)] backdrop-blur">
        <ul className="flex items-stretch justify-around">
          {tabs.map(({ key, label, icon: Icon }) => {
            const active = tab === key
            return (
              <li key={key} className="flex-1">
                <button
                  type="button"
                  onClick={() => setTab(key)}
                  aria-current={active ? "page" : undefined}
                  className="flex w-full flex-col items-center gap-1 py-3"
                >
                  <Icon
                    className={`h-5 w-5 transition-colors ${
                      active ? "text-primary" : "text-muted-foreground"
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`text-[11px] font-medium transition-colors ${
                      active ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {label}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>

      <CityPicker
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        cities={[...cities]}
        selectedCity={city}
        selectedDistrict={district}
        onSelect={(c, d) => {
          setCity(c as City)
          setDistrict(d)
          setPickerOpen(false)
        }}
      />
    </div>
  )
}

function LoadingState() {
  return (
    <div className="flex flex-col gap-5 pt-2">
      <div className="h-44 animate-pulse rounded-3xl bg-muted" />
      <div className="flex flex-col gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-16 animate-pulse rounded-2xl bg-muted" />
        ))}
      </div>
    </div>
  )
}

function ErrorState() {
  return (
    <div className="mt-10 flex flex-col items-center gap-2 rounded-2xl border border-border bg-card px-6 py-10 text-center">
      <p className="font-medium text-foreground">Vakitler yüklenemedi</p>
      <p className="text-sm text-muted-foreground">
        İnternet bağlantınızı kontrol edip tekrar deneyin.
      </p>
    </div>
  )
}
