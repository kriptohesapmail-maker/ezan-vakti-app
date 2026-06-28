"use client"

import { useEffect, useState } from "react"
import { Compass, Navigation2 } from "lucide-react"
import { qiblaDirections } from "@/lib/prayer-data"

export function QiblaCompass({ city }: { city: string }) {
  const qibla = qiblaDirections[city] ?? 151
  const [heading, setHeading] = useState(0)
  const [hasSensor, setHasSensor] = useState(false)

  useEffect(() => {
    function handle(e: DeviceOrientationEvent) {
      // iOS webkitCompassHeading, diğerleri alpha
      const webkit = (e as unknown as { webkitCompassHeading?: number })
        .webkitCompassHeading
      if (typeof webkit === "number") {
        setHasSensor(true)
        setHeading(webkit)
      } else if (e.alpha != null) {
        setHasSensor(true)
        setHeading(360 - e.alpha)
      }
    }
    window.addEventListener("deviceorientation", handle, true)
    return () => window.removeEventListener("deviceorientation", handle, true)
  }, [])

  // Pusula kadranı cihaz yönüne göre döner
  const dialRotation = -heading
  // Kıble oku, kadran üzerinde sabit açıda durur
  const qiblaRotation = qibla - heading

  const marks = Array.from({ length: 12 }, (_, i) => i * 30)
  const labels: { deg: number; text: string }[] = [
    { deg: 0, text: "K" },
    { deg: 90, text: "D" },
    { deg: 180, text: "G" },
    { deg: 270, text: "B" },
  ]

  return (
    <section className="flex flex-col items-center gap-6 pt-2">
      <div className="w-full">
        <h2 className="text-lg font-semibold text-foreground">Kıble Pusulası</h2>
        <p className="text-sm text-muted-foreground">{city}</p>
      </div>

      <div className="relative flex h-72 w-72 items-center justify-center">
        {/* Sabit üst işaret */}
        <div
          aria-hidden="true"
          className="absolute -top-1 z-10 h-0 w-0 border-x-8 border-t-[14px] border-x-transparent border-t-primary"
        />

        {/* Dönen kadran */}
        <div
          className="relative h-64 w-64 rounded-full border border-border bg-card shadow-sm transition-transform duration-150 ease-out"
          style={{ transform: `rotate(${dialRotation}deg)` }}
        >
          {marks.map((deg) => (
            <div
              key={deg}
              className="absolute left-1/2 top-1/2 h-32 w-px origin-bottom"
              style={{ transform: `translate(-50%, -100%) rotate(${deg}deg)` }}
            >
              <div
                className={`mx-auto ${
                  deg % 90 === 0 ? "h-3 w-0.5 bg-primary" : "h-2 w-px bg-border"
                }`}
              />
            </div>
          ))}

          {labels.map(({ deg, text }) => (
            <div
              key={text}
              className="absolute left-1/2 top-1/2 h-28 w-6 origin-bottom"
              style={{ transform: `translate(-50%, -100%) rotate(${deg}deg)` }}
            >
              <span
                className="block text-center text-sm font-semibold text-muted-foreground"
                style={{ transform: `rotate(${-deg}deg)` }}
              >
                {text}
              </span>
            </div>
          ))}

          {/* Kıble göstergesi */}
          <div
            className="absolute left-1/2 top-1/2 h-28 w-10 origin-bottom transition-transform duration-150 ease-out"
            style={{ transform: `translate(-50%, -100%) rotate(${qibla}deg)` }}
          >
            <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-foreground shadow">
              <Navigation2 className="h-5 w-5" aria-hidden="true" />
            </div>
          </div>

          {/* Merkez */}
          <div className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <Compass className="h-7 w-7" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col items-center gap-2 rounded-2xl border border-border bg-card px-5 py-4">
        <p className="text-sm text-muted-foreground">Kıble Açısı</p>
        <p className="font-mono text-2xl font-semibold tabular-nums text-foreground">
          {qibla}°
        </p>
        <p className="text-center text-xs text-muted-foreground">
          {hasSensor
            ? "Telefonunu düz tut ve altın oku takip et."
            : "Pusula sensörü bulunamadı. Açı kuzeyden saat yönünde gösterilir."}
        </p>
      </div>

      {/* Görsel referans için ok döndürme bilgisi (erişilebilirlik dışı) */}
      <span className="sr-only">
        Kıble yönü {qibla} derece, cihaz yönü {Math.round(heading)} dereceye göre{" "}
        {Math.round(qiblaRotation)} derecede.
      </span>
    </section>
  )
}
