"use client"

import { useEffect, useRef, useState } from "react"
import {
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  Info,
  Languages,
  List,
  Sparkles,
  Volume2,
} from "lucide-react"
import { useSurahDetail, type Ayah } from "@/lib/use-quran"
import { useQuranCursor } from "@/lib/use-quran-cursor"
import { turkishSurahName } from "@/lib/surah-names-tr"
import { parseTajweed, tajweedColor, tajweedLegend, toArabicNumber } from "@/lib/tajweed"
import { SurahListDrawer } from "@/components/surah-list-drawer"
import { TajweedRules } from "@/components/tajweed-rules"

// Ayetin Arapça metnini düz ya da tecvid renkli olarak basar
function ArabicText({ ayah, colored }: { ayah: Ayah; colored: boolean }) {
  if (!colored) return <>{ayah.arabic}</>
  return (
    <>
      {parseTajweed(ayah.tajweed).map((seg, i) =>
        seg.category ? (
          <span key={i} style={{ color: tajweedColor[seg.category] }}>
            {seg.text}
          </span>
        ) : (
          <span key={i}>{seg.text}</span>
        ),
      )}
    </>
  )
}

export function QuranView() {
  const { cursor, save, ready } = useQuranCursor()

  const [surah, setSurah] = useState(1)
  const [mealOn, setMealOn] = useState(false)
  const [tajweedOn, setTajweedOn] = useState(false)
  const [showList, setShowList] = useState(false)
  const [showRules, setShowRules] = useState(false)
  const [playing, setPlaying] = useState<number | null>(null)
  const [pendingScroll, setPendingScroll] = useState<number | null>(null)

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const ayahRefs = useRef<Map<number, HTMLElement>>(new Map())
  const initialised = useRef(false)

  const { detail, error, isLoading } = useSurahDetail(surah)

  // Kaldığı yerden devam et (yalnızca ilk girişte)
  useEffect(() => {
    if (!ready || initialised.current) return
    initialised.current = true
    if (cursor) {
      setSurah(cursor.surah)
      setPendingScroll(cursor.ayah)
    }
  }, [ready, cursor])

  // İmlece kaydır
  useEffect(() => {
    if (!detail || pendingScroll == null) return
    const el = ayahRefs.current.get(pendingScroll)
    if (el) {
      el.scrollIntoView({ block: "center", behavior: "smooth" })
      setPendingScroll(null)
    }
  }, [detail, pendingScroll])

  // Sure değişince sesi durdur
  useEffect(() => {
    audioRef.current?.pause()
    setPlaying(null)
  }, [surah])

  function playAyah(a: Ayah) {
    const el = audioRef.current
    if (!el || !a.audio) return
    if (playing === a.numberInSurah) {
      el.pause()
      setPlaying(null)
      return
    }
    el.src = a.audio
    el.play().catch(() => {})
    setPlaying(a.numberInSurah)
  }

  function startPress(a: Ayah) {
    if (pressTimer.current) clearTimeout(pressTimer.current)
    pressTimer.current = setTimeout(() => playAyah(a), 450)
  }
  function endPress() {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current)
      pressTimer.current = null
    }
  }

  function goToSurah(n: number) {
    setSurah(n)
    setShowList(false)
    window.scrollTo({ top: 0 })
  }

  const isBookmarked = (ayahNo: number) =>
    cursor?.surah === surah && cursor?.ayah === ayahNo

  const besmele = surah !== 1 && surah !== 9

  return (
    <section className="pt-2">
      <audio ref={audioRef} onEnded={() => setPlaying(null)} className="hidden" />

      {/* Araç çubuğu */}
      <div className="sticky top-0 z-10 -mx-5 mb-3 border-b border-border bg-background/90 px-5 py-2 backdrop-blur">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowList(true)}
            className="flex min-w-0 items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            <List className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            <span className="truncate">{turkishSurahName(surah)}</span>
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMealOn((v) => !v)}
              aria-pressed={mealOn}
              aria-label="Meali göster/gizle"
              className={`flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors ${
                mealOn
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-secondary"
              }`}
            >
              <Languages className="h-4 w-4" aria-hidden="true" />
              Meal
            </button>
            <button
              type="button"
              onClick={() => setTajweedOn((v) => !v)}
              aria-pressed={tajweedOn}
              aria-label="Tecvid renklerini göster/gizle"
              className={`flex h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition-colors ${
                tajweedOn
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-secondary"
              }`}
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Tecvid
            </button>
          </div>
        </div>

        {/* Tecvid renk efsanesi */}
        {tajweedOn && (
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5">
            {tajweedLegend.map((m) => (
              <span key={m.category} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: m.color }}
                  aria-hidden="true"
                />
                {m.label}
              </span>
            ))}
            <button
              type="button"
              onClick={() => setShowRules(true)}
              className="flex items-center gap-1 rounded-full border border-border bg-card px-2 py-0.5 text-[11px] font-medium text-primary transition-colors hover:bg-secondary"
            >
              <Info className="h-3 w-3" aria-hidden="true" />
              Kuralları öğren
            </button>
          </div>
        )}
      </div>

      {/* İpucu */}
      <p className="mb-3 flex items-center gap-1.5 px-1 text-xs text-muted-foreground">
        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
        Sesli dinlemek için ayete basılı tutun · imleç için
        <Bookmark className="h-3.5 w-3.5" aria-hidden="true" /> simgesine dokunun
      </p>

      {error ? (
        <div className="mt-10 rounded-2xl border border-border bg-card px-6 py-10 text-center text-sm text-muted-foreground">
          Sure yüklenemedi. Lütfen tekrar deneyin.
        </div>
      ) : isLoading || !detail ? (
        <div className="flex flex-col gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl bg-muted" />
          ))}
        </div>
      ) : (
        <>
          {/* Sure başlığı */}
          <div className="mb-4 rounded-3xl border border-border bg-card px-5 py-5 text-center">
            <p className="font-arabic text-3xl text-primary" dir="rtl">
              {detail.name}
            </p>
            <p className="mt-1 font-semibold text-foreground">
              {turkishSurahName(surah)}
            </p>
            <p className="text-xs text-muted-foreground">
              {detail.revelationType === "Meccan" ? "Mekki" : "Medeni"} ·{" "}
              {detail.ayahs.length} ayet
            </p>
            {besmele && (
              <p
                className="mt-4 border-t border-border pt-4 font-arabic text-2xl leading-loose text-foreground"
                dir="rtl"
              >
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </p>
            )}
          </div>

          {mealOn ? (
            /* Meal modu — kart düzeni */
            <div className="flex flex-col gap-3">
              {detail.ayahs.map((a) => (
                <article
                  key={a.number}
                  ref={(el) => {
                    if (el) ayahRefs.current.set(a.numberInSurah, el)
                  }}
                  onPointerDown={() => startPress(a)}
                  onPointerUp={endPress}
                  onPointerLeave={endPress}
                  onContextMenu={(e) => e.preventDefault()}
                  className={`select-none rounded-2xl border bg-card px-4 py-4 transition-colors ${
                    playing === a.numberInSurah
                      ? "border-primary ring-2 ring-primary/30"
                      : isBookmarked(a.numberInSurah)
                        ? "border-accent"
                        : "border-border"
                  }`}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-arabic flex h-7 min-w-7 items-center justify-center rounded-full bg-primary/10 px-1.5 text-sm font-semibold text-primary">
                      {toArabicNumber(a.numberInSurah)}
                    </span>
                    <BookmarkButton
                      active={isBookmarked(a.numberInSurah)}
                      onClick={() => save({ surah, ayah: a.numberInSurah })}
                    />
                  </div>
                  <p
                    className="font-arabic text-2xl leading-[2.4] text-foreground"
                    dir="rtl"
                    lang="ar"
                  >
                    <ArabicText ayah={a} colored={tajweedOn} />
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {a.translation}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            /* Mushaf modu — sürekli Arapça */
            <div
              className="rounded-3xl border border-border bg-card px-5 py-6 text-justify font-arabic text-[1.7rem] leading-[2.6] text-foreground"
              dir="rtl"
              lang="ar"
            >
              {detail.ayahs.map((a) => (
                <span
                  key={a.number}
                  ref={(el) => {
                    if (el) ayahRefs.current.set(a.numberInSurah, el)
                  }}
                  onPointerDown={() => startPress(a)}
                  onPointerUp={endPress}
                  onPointerLeave={endPress}
                  onContextMenu={(e) => e.preventDefault()}
                  className={`select-none rounded-md px-0.5 transition-colors ${
                    playing === a.numberInSurah
                      ? "bg-primary/15"
                      : isBookmarked(a.numberInSurah)
                        ? "bg-accent/25"
                        : ""
                  }`}
                >
                  <ArabicText ayah={a} colored={tajweedOn} />{" "}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      save({ surah, ayah: a.numberInSurah })
                    }}
                    aria-label={`${a.numberInSurah}. ayete imleç koy`}
                    className={`mx-0.5 inline-flex h-8 min-w-8 items-center justify-center rounded-full border px-1.5 align-middle text-base font-semibold transition-colors ${
                      isBookmarked(a.numberInSurah)
                        ? "border-accent bg-accent text-accent-foreground"
                        : "border-primary/30 text-primary hover:bg-primary/10"
                    }`}
                  >
                    {toArabicNumber(a.numberInSurah)}
                  </button>{" "}
                </span>
              ))}
            </div>
          )}

          {/* Sure gezinme */}
          <div className="mt-5 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={surah <= 1}
              onClick={() => goToSurah(surah - 1)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl border border-border bg-card py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
              Önceki
            </button>
            <button
              type="button"
              disabled={surah >= 114}
              onClick={() => goToSurah(surah + 1)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl border border-border bg-card py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary disabled:opacity-40"
            >
              Sonraki
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </>
      )}

      <SurahListDrawer
        open={showList}
        currentSurah={surah}
        onSelect={goToSurah}
        onClose={() => setShowList(false)}
      />
      {showRules && <TajweedRules onClose={() => setShowRules(false)} />}
    </section>
  )
}

function BookmarkButton({
  active,
  onClick,
}: {
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="İmleç koy"
      aria-pressed={active}
      className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
        active ? "text-accent" : "text-muted-foreground hover:text-primary"
      }`}
    >
      {active ? (
        <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Bookmark className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  )
}
