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
  Settings,
  Sparkles,
  Volume2,
  X,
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
  const [showSettings, setShowSettings] = useState(false)
  const [playing, setPlaying] = useState<number | null>(null)
  const [pendingScroll, setPendingScroll] = useState<number | null>(null)
  const [fontSize, setFontSize] = useState(1.7)
  const [lineHeight, setLineHeight] = useState(2.6)
  const [pageMode, setPageMode] = useState(false)
  const [currentPage, setCurrentPage] = useState(0)
  const [ayahsPerPage, setAyahsPerPage] = useState(15)

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const ayahRefs = useRef<Map<number, HTMLElement>>(new Map())
  const initialised = useRef(false)
  const touchStartX = useRef<number>(0)
  const touchEndX = useRef<number>(0)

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

  // Ayarları localStorage'dan yükle
  useEffect(() => {
    const savedFontSize = localStorage.getItem("quranFontSize")
    const savedLineHeight = localStorage.getItem("quranLineHeight")
    const savedAyahsPerPage = localStorage.getItem("quranAyahsPerPage")
    const savedPageMode = localStorage.getItem("quranPageMode")
    if (savedFontSize) setFontSize(parseFloat(savedFontSize))
    if (savedLineHeight) setLineHeight(parseFloat(savedLineHeight))
    if (savedAyahsPerPage) setAyahsPerPage(parseInt(savedAyahsPerPage))
    if (savedPageMode) setPageMode(savedPageMode === "true")
  }, [])

  // Ayarları localStorage'a kaydet
  useEffect(() => {
    localStorage.setItem("quranFontSize", String(fontSize))
    localStorage.setItem("quranLineHeight", String(lineHeight))
    localStorage.setItem("quranAyahsPerPage", String(ayahsPerPage))
    localStorage.setItem("quranPageMode", String(pageMode))
  }, [fontSize, lineHeight, ayahsPerPage, pageMode])

  // Swipe gesture handling
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0].screenX
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].screenX
    handleSwipe()
  }

  const handleSwipe = () => {
    const swipeThreshold = 50
    const diff = touchStartX.current - touchEndX.current

    if (pageMode && detail) {
      const totalPages = Math.ceil(detail.ayahs.length / ayahsPerPage)
      
      if (diff > swipeThreshold) {
        // Sola kaydır - sonraki sayfa
        if (currentPage < totalPages - 1) {
          setCurrentPage(currentPage + 1)
        } else if (surah < 114) {
          // Son sayfadaysa ve sonraki sure varsa
          goToSurah(surah + 1)
          setCurrentPage(0)
        }
      } else if (diff < -swipeThreshold) {
        // Sağa kaydır - önceki sayfa
        if (currentPage > 0) {
          setCurrentPage(currentPage - 1)
        } else if (surah > 1) {
          // İlk sayfadaysa ve önceki sure varsa
          goToSurah(surah - 1)
          setCurrentPage(0)
        }
      }
    } else {
      // Sure bazlı geçiş (eski mantık)
      if (diff > swipeThreshold) {
        // Sola kaydır - sonraki sure
        if (surah < 114) goToSurah(surah + 1)
      } else if (diff < -swipeThreshold) {
        // Sağa kaydır - önceki sure
        if (surah > 1) goToSurah(surah - 1)
      }
    }
  }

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
    setCurrentPage(0)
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
            <button
              type="button"
              onClick={() => setShowSettings(true)}
              aria-label="Ayarlar"
              className="flex h-9 items-center justify-center rounded-full border border-border bg-card px-3 text-foreground transition-colors hover:bg-secondary"
            >
              <Settings className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setPageMode(!pageMode)}
              aria-pressed={pageMode}
              aria-label="Sayfa modu"
              className={`flex h-9 items-center justify-center rounded-full border px-3 text-xs font-medium transition-colors ${
                pageMode
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-secondary"
              }`}
            >
              {pageMode ? "Sayfa" : "Süre"}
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
            <>
              {pageMode ? (
                /* Sayfa modu */
                <div
                  className="rounded-3xl border border-border bg-card px-5 py-6 text-justify font-arabic text-foreground"
                  dir="rtl"
                  lang="ar"
                  style={{ fontSize: `${fontSize}rem`, lineHeight: lineHeight }}
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  {detail.ayahs
                    .slice(currentPage * ayahsPerPage, (currentPage + 1) * ayahsPerPage)
                    .map((a) => (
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
              ) : (
                /* Sürekli mod */
                <div
                  className="rounded-3xl border border-border bg-card px-5 py-6 text-justify font-arabic text-foreground"
                  dir="rtl"
                  lang="ar"
                  style={{ fontSize: `${fontSize}rem`, lineHeight: lineHeight }}
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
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

              {/* Sayfa göstergesi (sadece sayfa modunda) */}
              {pageMode && (
                <div className="mt-3 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <span>Sayfa {currentPage + 1}</span>
                  <span>/</span>
                  <span>{Math.ceil(detail.ayahs.length / ayahsPerPage)}</span>
                </div>
              )}
            </>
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
      
      {/* Ayarlar Paneli */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 sm:items-center">
          <div className="w-full max-w-md rounded-t-3xl border border-border bg-card p-6 shadow-lg sm:rounded-3xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">Kur'an Ayarları</h3>
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                aria-label="Kapat"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-secondary text-foreground transition-colors hover:bg-muted"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Yazı Boyutu */}
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Yazı Boyutu: {fontSize.toFixed(1)}rem
                </label>
                <input
                  type="range"
                  min="1.2"
                  max="2.5"
                  step="0.1"
                  value={fontSize}
                  onChange={(e) => setFontSize(parseFloat(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                  <span>Küçük</span>
                  <span>Büyük</span>
                </div>
              </div>

              {/* Satır Yüksekliği */}
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Satır Yüksekliği: {lineHeight.toFixed(1)}
                </label>
                <input
                  type="range"
                  min="1.8"
                  max="3.5"
                  step="0.1"
                  value={lineHeight}
                  onChange={(e) => setLineHeight(parseFloat(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                  <span>Sık</span>
                  <span>Geniş</span>
                </div>
              </div>

              {/* Sayfa Başına Ayet Sayısı */}
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Sayfa Başına Ayet: {ayahsPerPage}
                </label>
                <input
                  type="range"
                  min="5"
                  max="30"
                  step="1"
                  value={ayahsPerPage}
                  onChange={(e) => setAyahsPerPage(parseInt(e.target.value))}
                  className="w-full accent-primary"
                />
                <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                  <span>5</span>
                  <span>30</span>
                </div>
              </div>

              {/* Önizleme */}
              <div className="rounded-2xl border border-border bg-muted/50 p-4">
                <p className="text-center font-arabic text-foreground" dir="rtl" style={{ fontSize: `${fontSize}rem`, lineHeight }}>
                  بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                </p>
                <p className="mt-2 text-center text-xs text-muted-foreground">Önizleme</p>
              </div>

              {/* Varsayılanlara Dön */}
              <button
                type="button"
                onClick={() => {
                  setFontSize(1.7)
                  setLineHeight(2.6)
                  setAyahsPerPage(15)
                }}
                className="w-full rounded-2xl border border-border bg-card py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                Varsayılanlara Dön
              </button>
            </div>
          </div>
        </div>
      )}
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
