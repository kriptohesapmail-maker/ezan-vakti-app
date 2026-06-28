"use client"

import useSWR from "swr"
import {
  cityToEnglish,
  parseTimings,
  prayerMeta,
  type AladhanTimings,
  type Prayer,
} from "@/lib/prayer-data"

const ALADHAN = "https://api.aladhan.com/v1"
// 13 = Diyanet İşleri Başkanlığı (Türkiye)
const METHOD = 13

const jsonFetcher = async (url: string) => {
  const res = await fetch(url)
  if (!res.ok) throw new Error("İstek başarısız oldu")
  return res.json()
}

// DD-MM-YYYY formatı (Aladhan tarih formatı)
function formatDate(d: Date): string {
  const dd = String(d.getDate()).padStart(2, "0")
  const mm = String(d.getMonth() + 1).padStart(2, "0")
  const yyyy = d.getFullYear()
  return `${dd}-${mm}-${yyyy}`
}

function cityParam(city: string, district?: string): string {
  const cityEn = cityToEnglish[city] ?? city
  if (district) {
    // İlçe varsa, şehir-ilçe formatında kullan
    return `${cityEn},${district}`
  }
  return cityEn
}

export type DayTimes = {
  date: Date
  prayers: Prayer[]
}

// Belirli bir tarihin vakitleri
export function useTodayTimes(city: string, district?: string, date?: Date) {
  const targetDate = date || new Date()
  const today = formatDate(targetDate)
  const url = `${ALADHAN}/timingsByCity/${today}?city=${encodeURIComponent(
    cityParam(city, district),
  )}&country=Turkey&method=${METHOD}`

  const { data, error, isLoading } = useSWR(url, jsonFetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60 * 60 * 1000,
  })

  const timings = data?.data?.timings as AladhanTimings | undefined
  const prayers = timings ? parseTimings(timings) : null
  const hijri = data?.data?.date?.hijri
    ? `${data.data.date.hijri.day} ${data.data.date.hijri.month.en} ${data.data.date.hijri.year}`
    : null

  return { prayers, hijri, error, isLoading }
}

// 7 günlük vakitler
export function useWeekTimes(city: string, district?: string) {
  const start = new Date()
  start.setHours(0, 0, 0, 0)
  const key = ["week", cityParam(city, district), formatDate(start)]

  const { data, error, isLoading } = useSWR<DayTimes[]>(
    key,
    async () => {
      const reqs = Array.from({ length: 7 }, (_, i) => {
        const d = new Date(start)
        d.setDate(start.getDate() + i)
        const url = `${ALADHAN}/timingsByCity/${formatDate(d)}?city=${encodeURIComponent(
          cityParam(city, district),
        )}&country=Turkey&method=${METHOD}`
        return jsonFetcher(url).then((json) => ({
          date: d,
          prayers: parseTimings(json.data.timings as AladhanTimings),
        }))
      })
      return Promise.all(reqs)
    },
    { revalidateOnFocus: false, dedupingInterval: 60 * 60 * 1000 },
  )

  return { days: data ?? null, error, isLoading }
}

// Yıllık vakitler
export function useYearTimes(city: string, district?: string) {
  const start = new Date()
  start.setMonth(0, 1) // Yılın başı
  start.setHours(0, 0, 0, 0)
  const key = ["year", cityParam(city, district), formatDate(start)]

  const { data, error, isLoading } = useSWR<DayTimes[]>(
    key,
    async () => {
      const daysInYear = 365
      const reqs = Array.from({ length: daysInYear }, (_, i) => {
        const d = new Date(start)
        d.setDate(start.getDate() + i)
        const url = `${ALADHAN}/timingsByCity/${formatDate(d)}?city=${encodeURIComponent(
          cityParam(city, district),
        )}&country=Turkey&method=${METHOD}`
        return jsonFetcher(url).then((json) => ({
          date: d,
          prayers: parseTimings(json.data.timings as AladhanTimings),
        }))
      })
      return Promise.all(reqs)
    },
    { revalidateOnFocus: false, dedupingInterval: 24 * 60 * 60 * 1000 },
  )

  return { days: data ?? null, error, isLoading }
}

// Aylık hijri tarihler
export function useMonthHijriDates(city: string, year: number, month: number, district?: string) {
  const start = new Date(year, month, 1)
  const end = new Date(year, month + 1, 0)
  const key = ["month-hijri", cityParam(city, district), year, month]

  const { data, error, isLoading } = useSWR<Record<string, string>>(
    key,
    async () => {
      const daysInMonth = end.getDate()
      const hijriDates: Record<string, string> = {}
      
      const reqs = Array.from({ length: daysInMonth }, (_, i) => {
        const d = new Date(year, month, i + 1)
        const url = `${ALADHAN}/timingsByCity/${formatDate(d)}?city=${encodeURIComponent(
          cityParam(city, district),
        )}&country=Turkey&method=${METHOD}`
        return jsonFetcher(url).then((json) => {
          const hijri = json.data.date.hijri as string
          hijriDates[formatDate(d)] = hijri
        })
      })
      
      await Promise.all(reqs)
      return hijriDates
    },
    { revalidateOnFocus: false, dedupingInterval: 24 * 60 * 60 * 1000 },
  )

  return { hijriDates: data ?? null, error, isLoading }
}

export { prayerMeta }
