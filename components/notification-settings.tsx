"use client"

import { useState, useEffect } from "react"
import { Bell, Clock, Vibrate, Volume2, Moon } from "lucide-react"
import type { Prayer, PrayerKey } from "@/lib/prayer-data"

function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (v: boolean) => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
        checked ? "bg-primary" : "bg-border"
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-card shadow transition-transform ${
          checked ? "translate-x-[22px]" : "translate-x-0.5"
        }`}
      />
    </button>
  )
}

export function NotificationSettings({
  prayers,
  city,
}: {
  prayers: Prayer[] | null
  city: string
}) {
  const list = prayers ?? []
  const [enabled, setEnabled] = useState<Record<PrayerKey, boolean>>({
    imsak: true,
    gunes: false,
    ogle: true,
    ikindi: true,
    aksam: true,
    yatsi: true,
  })
  const [sound, setSound] = useState(true)
  const [vibrate, setVibrate] = useState(true)
  const [preMinutes, setPreMinutes] = useState(15)
  const [preNotificationEnabled, setPreNotificationEnabled] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  // Önceden hatırlat ayarlarını localStorage'a kaydet
  useEffect(() => {
    localStorage.setItem("preMinutes", String(preMinutes))
    localStorage.setItem("preNotificationEnabled", String(preNotificationEnabled))
  }, [preMinutes, preNotificationEnabled])

  useEffect(() => {
    const saved = localStorage.getItem("darkMode")
    // Sadece açıkça "true" ise koyu mod aç, yoksa açık (light mode)
    if (saved === "true") {
      setDarkMode(true)
      document.documentElement.classList.add("dark")
    } else {
      setDarkMode(false)
      document.documentElement.classList.remove("dark")
    }
  }, [])

  const toggleDarkMode = () => {
    const newValue = !darkMode
    setDarkMode(newValue)
    localStorage.setItem("darkMode", String(newValue))
    if (newValue) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  return (
    <section className="flex flex-col gap-6 pt-2">
      <div>
        <h2 className="text-lg font-semibold text-foreground">
          Bildirim Ayarları
        </h2>
        <p className="text-sm text-muted-foreground">{city}</p>
      </div>

      {/* Genel */}
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <Row icon={Moon} title="Koyu Mod" desc="Uygulamanın karanlık temasını kullan">
          <Toggle checked={darkMode} onChange={toggleDarkMode} label="Koyu mod" />
        </Row>
        <Row
          icon={Volume2}
          title="Ezan sesi"
          desc="Bildirimde ezan sesi çal"
          border
        >
          <Toggle checked={sound} onChange={setSound} label="Ezan sesi" />
        </Row>
        <Row
          icon={Vibrate}
          title="Titreşim"
          desc="Bildirimde telefonu titret"
          border
        >
          <Toggle checked={vibrate} onChange={setVibrate} label="Titreşim" />
        </Row>
        <Row
          icon={Clock}
          title="Önceden hatırlat"
          desc={preNotificationEnabled ? `Vakitten ${preMinutes} dk önce` : "Kapalı"}
          border
        >
          <div className="flex items-center gap-2">
            <Toggle checked={preNotificationEnabled} onChange={setPreNotificationEnabled} label="Önceden hatırlat" />
            {preNotificationEnabled && (
              <div className="flex gap-1">
                {Array.from({ length: 12 }, (_, i) => (i + 1) * 5).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setPreMinutes(m)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                      preMinutes === m
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {m === 60 ? "1 saat" : `${m} dk`}
                  </button>
                ))}
              </div>
            )}
          </div>
        </Row>
      </div>

      {/* Vakit bazlı */}
      <div>
        <h3 className="mb-2 flex items-center gap-2 px-1 text-sm font-semibold text-foreground">
          <Bell className="h-4 w-4 text-primary" aria-hidden="true" />
          Vakit Bildirimleri
        </h3>
        <div className="overflow-hidden rounded-2xl border border-border bg-card">
          {list.map((p, i) => (
            <div
              key={p.key}
              className={`flex items-center justify-between px-4 py-3.5 ${
                i !== list.length - 1 ? "border-b border-border" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="font-mono text-sm tabular-nums text-muted-foreground">
                  {p.time}
                </span>
                <span className="text-sm font-medium text-foreground">
                  {p.name}
                </span>
              </div>
              <Toggle
                checked={enabled[p.key]}
                onChange={(v) =>
                  setEnabled((prev) => ({ ...prev, [p.key]: v }))
                }
                label={`${p.name} bildirimi`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Row({
  icon: Icon,
  title,
  desc,
  border,
  children,
}: {
  icon: typeof Bell
  title: string
  desc: string
  border?: boolean
  children: React.ReactNode
}) {
  return (
    <div
      className={`flex items-center justify-between px-4 py-3.5 ${
        border ? "border-t border-border" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary text-primary">
          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-medium text-foreground">{title}</p>
          <p className="text-xs text-muted-foreground">{desc}</p>
        </div>
      </div>
      {children}
    </div>
  )
}
