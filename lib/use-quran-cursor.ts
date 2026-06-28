"use client"

import { useEffect, useState } from "react"

export type QuranCursor = {
  surah: number
  ayah: number
}

const KEY = "ezan-vakti:quran-cursor"

// Kaldığı yeri (sure + ayet) tarayıcıda saklar — yalnızca okuma tercihidir
export function useQuranCursor() {
  const [cursor, setCursor] = useState<QuranCursor | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY)
      if (raw) setCursor(JSON.parse(raw) as QuranCursor)
    } catch {
      // yok say
    }
    setReady(true)
  }, [])

  const save = (next: QuranCursor) => {
    setCursor(next)
    try {
      localStorage.setItem(KEY, JSON.stringify(next))
    } catch {
      // yok say
    }
  }

  const clear = () => {
    setCursor(null)
    try {
      localStorage.removeItem(KEY)
    } catch {
      // yok say
    }
  }

  return { cursor, save, clear, ready }
}
