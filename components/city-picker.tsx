"use client"

import { useState } from "react"
import { Check, MapPin, Search, X, ChevronLeft } from "lucide-react"
import { getDistricts } from "@/lib/districts"

type Step = "city" | "district"

export function CityPicker({
  open,
  onClose,
  cities,
  selectedCity,
  selectedDistrict,
  onSelect,
}: {
  open: boolean
  onClose: () => void
  cities: string[]
  selectedCity: string
  selectedDistrict?: string
  onSelect: (city: string, district?: string) => void
}) {
  const [step, setStep] = useState<Step>("city")
  const [query, setQuery] = useState("")
  const [tempCity, setTempCity] = useState(selectedCity)

  if (!open) return null

  const filtered = step === "city"
    ? cities.filter((c) =>
        c.toLocaleLowerCase("tr-TR").includes(query.toLocaleLowerCase("tr-TR")),
      )
    : getDistricts(tempCity).filter((d) =>
        d.toLocaleLowerCase("tr-TR").includes(query.toLocaleLowerCase("tr-TR")),
      )

  const handleCitySelect = (city: string) => {
    setTempCity(city)
    setStep("district")
    setQuery("")
  }

  const handleDistrictSelect = (district: string) => {
    onSelect(tempCity, district)
    onClose()
  }

  const handleBack = () => {
    setStep("city")
    setQuery("")
  }

  const title = step === "city" ? "Şehir Seç" : "İlçe Seç"
  const placeholder = step === "city" ? "Şehir ara..." : "İlçe ara..."
  const selected = step === "city" ? selectedCity : selectedDistrict

  return (
    <div className="fixed inset-0 z-50 mx-auto flex w-full max-w-md flex-col justify-end">
      <button
        type="button"
        aria-label="Kapat"
        onClick={onClose}
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm"
      />
      <div className="relative max-h-[80dvh] overflow-hidden rounded-t-3xl border-t border-border bg-card pb-[env(safe-area-inset-bottom)]">
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <div className="flex items-center gap-3">
            {step === "district" && (
              <button
                type="button"
                onClick={handleBack}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-muted-foreground"
                aria-label="Geri"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
            <h2 className="text-base font-semibold text-foreground">{title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-muted-foreground"
            aria-label="Kapat"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-5 pb-3">
          <div className="flex items-center gap-2 rounded-xl border border-border bg-background px-3 py-2.5">
            <Search className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </div>
        </div>

        <ul className="max-h-[55dvh] overflow-y-auto px-3 pb-4">
          {filtered.map((item) => {
            const isSelected = item === selected
            const handleClick = step === "city" 
              ? () => handleCitySelect(item)
              : () => handleDistrictSelect(item)
            
            return (
              <li key={item}>
                <button
                  type="button"
                  onClick={handleClick}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left transition-colors hover:bg-secondary"
                >
                  <span className="flex items-center gap-3">
                    <MapPin
                      className={`h-4 w-4 ${
                        isSelected ? "text-primary" : "text-muted-foreground"
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`text-sm ${
                        isSelected
                          ? "font-semibold text-foreground"
                          : "text-foreground"
                      }`}
                    >
                      {item}
                    </span>
                  </span>
                  {isSelected && (
                    <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                  )}
                </button>
              </li>
            )
          })}
          {filtered.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-muted-foreground">
              Sonuç bulunamadı
            </li>
          )}
        </ul>
      </div>
    </div>
  )
}
