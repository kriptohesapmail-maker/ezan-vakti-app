import { Moon, Sun, Sunrise, Sunset, CloudSun, CloudMoon } from "lucide-react"
import type { Prayer, PrayerKey } from "@/lib/prayer-data"

const icons: Record<PrayerKey, typeof Sun> = {
  imsak: CloudMoon,
  gunes: Sunrise,
  ogle: Sun,
  ikindi: CloudSun,
  aksam: Sunset,
  yatsi: Moon,
}

export function PrayerList({
  prayers,
  activeIndex,
}: {
  prayers: Prayer[]
  activeIndex: number
}) {
  return (
    <section aria-label="Günün namaz vakitleri" className="flex flex-col gap-2">
      <h2 className="px-1 text-sm font-semibold text-foreground">
        Bugünün Vakitleri
      </h2>
      <ul className="flex flex-col gap-2">
        {prayers.map((p, i) => {
          const Icon = icons[p.key]
          const active = i === activeIndex
          return (
            <li key={p.key}>
              <div
                className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 transition-colors ${
                  active
                    ? "border-primary/40 bg-primary/5"
                    : "border-border bg-card"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      active
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-primary"
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="leading-tight">
                    <p className="font-medium text-foreground">{p.name}</p>
                    {active && (
                      <p className="text-xs font-medium text-primary">
                        Şu anki vakit
                      </p>
                    )}
                  </div>
                </div>
                <span className="font-mono text-lg font-semibold tabular-nums text-foreground">
                  {p.time}
                </span>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
