import type { Prayer } from "@/lib/prayer-data"
import { useEffect, useState } from "react"

function pad(n: number) {
  return String(n).padStart(2, "0")
}

// Selçuklu mimarisi motifleri - karmaşık geometrik desen
const islamicPatternLight = `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M50 0l50 50-50 50L0 50 50 0zm0 8L8 50l42 42 42-42-42-42z'/%3E%3Cpath d='M50 15l35 35-35 35-35-35 35-35zm0 6L21 50l29 29 29-29-29-29z'/%3E%3Cpath d='M50 25l25 25-25 25-25-25 25-25zm0 5L30 50l20 20 20-20-20-20z'/%3E%3Ccircle cx='50' cy='50' r='12'/%3E%3Ccircle cx='50' cy='50' r='6'/%3E%3Cpath d='M50 0v8M50 92v8M0 50h8M92 50h8M14 14l6 6M80 80l6 6M86 14l-6 6M20 80l-6 6'/%3E%3Ccircle cx='50' cy='8' r='3'/%3E%3Ccircle cx='50' cy='92' r='3'/%3E%3Ccircle cx='8' cy='50' r='3'/%3E%3Ccircle cx='92' cy='50' r='3'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`

const islamicPatternDark = `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.07'%3E%3Cpath d='M50 0l50 50-50 50L0 50 50 0zm0 8L8 50l42 42 42-42-42-42z'/%3E%3Cpath d='M50 15l35 35-35 35-35-35 35-35zm0 6L21 50l29 29 29-29-29-29z'/%3E%3Cpath d='M50 25l25 25-25 25-25-25 25-25zm0 5L30 50l20 20 20-20-20-20z'/%3E%3Ccircle cx='50' cy='50' r='12'/%3E%3Ccircle cx='50' cy='50' r='6'/%3E%3Cpath d='M50 0v8M50 92v8M0 50h8M92 50h8M14 14l6 6M80 80l6 6M86 14l-6 6M20 80l-6 6'/%3E%3Ccircle cx='50' cy='8' r='3'/%3E%3Ccircle cx='50' cy='92' r='3'/%3E%3Ccircle cx='8' cy='50' r='3'/%3E%3Ccircle cx='92' cy='50' r='3'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`

export function NextPrayerHero({
  next,
  minutesUntilNext,
  now,
}: {
  next: Prayer
  minutesUntilNext: number
  now: Date
}) {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const checkDark = () => {
      const isDarkMode = document.documentElement.classList.contains('dark')
      setIsDark(isDarkMode)
    }
    checkDark()
    const observer = new MutationObserver(checkDark)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])

  const totalSeconds = minutesUntilNext * 60 - now.getSeconds()
  const hours = Math.floor(totalSeconds / 3600)
  const mins = Math.floor((totalSeconds % 3600) / 60)
  const secs = totalSeconds % 60
  const clock = `${pad(now.getHours())}:${pad(now.getMinutes())}`
  const pattern = isDark ? islamicPatternDark : islamicPatternLight

  return (
    <section className="relative overflow-hidden rounded-3xl bg-primary px-6 py-8 text-primary-foreground shadow-sm" style={{
      backgroundImage: pattern,
    }}>
      {/* dekoratif kıvrım */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-12 h-44 w-44 rounded-full border border-primary-foreground/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-12 -bottom-16 h-40 w-40 rounded-full border border-primary-foreground/10"
      />

      <div className="relative flex flex-col items-center text-center">
        <p className="text-base font-medium text-primary-foreground/90">
          {next.name} Vaktine Kalan
        </p>
        <p className="mt-1 font-mono text-5xl font-semibold tabular-nums">
          {pad(hours)}:{pad(mins)}:{pad(secs)}
        </p>
      </div>
    </section>
  )
}
