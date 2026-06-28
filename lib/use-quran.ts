"use client"

import useSWR from "swr"

const API = "https://api.alquran.cloud/v1"

const jsonFetcher = async (url: string) => {
  const res = await fetch(url)
  if (!res.ok) throw new Error("İstek başarısız oldu")
  return res.json()
}

export type Surah = {
  number: number
  name: string // Arapça
  englishName: string
  englishNameTranslation: string
  numberOfAyahs: number
  revelationType: "Meccan" | "Medinan"
}

export type Ayah = {
  number: number
  numberInSurah: number
  arabic: string
  tajweed: string // tecvid işaretli ham metin (köşeli parantez kodlaması)
  translation: string
  audio: string | null
}

export type SurahDetail = {
  number: number
  name: string
  englishName: string
  englishNameTranslation: string
  revelationType: string
  ayahs: Ayah[]
}

// Tüm surelerin listesi
export function useSurahList() {
  const { data, error, isLoading } = useSWR(`${API}/surah`, jsonFetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 24 * 60 * 60 * 1000,
  })
  const surahs = (data?.data as Surah[] | undefined) ?? null
  return { surahs, error, isLoading }
}

// Tek bir surenin Arapça metni + Türkçe (Diyanet) meali
export function useSurahDetail(surahNumber: number | null) {
  const url =
    surahNumber != null
      ? `${API}/surah/${surahNumber}/editions/quran-uthmani,tr.diyanet,ar.alafasy,quran-tajweed`
      : null

  const { data, error, isLoading } = useSWR(url, jsonFetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 24 * 60 * 60 * 1000,
  })

  let detail: SurahDetail | null = null
  if (data?.data?.length >= 2) {
    const [ar, tr, audio, tajweed] = data.data
    detail = {
      number: ar.number,
      name: ar.name,
      englishName: ar.englishName,
      englishNameTranslation: ar.englishNameTranslation,
      revelationType: ar.revelationType,
      ayahs: ar.ayahs.map(
        (a: { number: number; numberInSurah: number; text: string }, i: number) => ({
          number: a.number,
          numberInSurah: a.numberInSurah,
          arabic: a.text,
          tajweed: tajweed?.ayahs?.[i]?.text ?? a.text,
          translation: tr.ayahs[i]?.text ?? "",
          audio: audio?.ayahs?.[i]?.audio ?? null,
        }),
      ),
    }
  }

  return { detail, error, isLoading }
}
