"use client"

import { useEffect, useState } from "react"
import { ChevronDown, X } from "lucide-react"

type Rule = {
  title: string
  letters?: string
  desc: string
}

type Group = {
  heading: string
  arabic?: string
  rules: Rule[]
}

const groups: Group[] = [
  {
    heading: "Tenvin ve Sâkin Nûn Hâlleri",
    arabic: "نْ",
    rules: [
      {
        title: "İzhâr",
        letters: "ء ه ع ح غ خ",
        desc: "Sâkin nûn veya tenvinden sonra boğaz harflerinden (halk harfleri) biri gelirse, nûn açıkça ve gunnesiz okunur.",
      },
      {
        title: "İdgâm (Gunneli)",
        letters: "ي ن م و",
        desc: "Sâkin nûn veya tenvinden sonra bu harfler gelirse, nûn sonraki harfe kaynaştırılarak gunne ile okunur.",
      },
      {
        title: "İdgâm (Gunnesiz)",
        letters: "ل ر",
        desc: "Sâkin nûn veya tenvinden sonra lâm veya râ gelirse, gunne yapılmadan kaynaştırılarak okunur.",
      },
      {
        title: "İklâb",
        letters: "ب",
        desc: "Sâkin nûn veya tenvinden sonra 'be' harfi gelirse, nûn 'mim'e çevrilerek gunne ile okunur.",
      },
      {
        title: "İhfâ",
        letters: "Kalan 15 harf",
        desc: "İzhâr, idgâm ve iklâb harfleri dışındaki harflerden biri gelirse, nûn gizlenerek gunne ile okunur.",
      },
    ],
  },
  {
    heading: "Sâkin Mîm Hâlleri",
    arabic: "مْ",
    rules: [
      {
        title: "İhfâ-i Şefevî",
        letters: "ب",
        desc: "Sâkin mîmden sonra 'be' harfi gelirse, mîm dudaklar hafifçe kapatılarak gunne ile gizlenir.",
      },
      {
        title: "İdgâm-ı Misleyn (Şefevî)",
        letters: "م",
        desc: "Sâkin mîmden sonra harekeli bir mîm gelirse, iki mîm birleştirilerek gunne ile okunur.",
      },
      {
        title: "İzhâr-ı Şefevî",
        letters: "Kalan harfler",
        desc: "Sâkin mîmden sonra 'be' ve 'mîm' dışındaki harfler gelirse, mîm açıkça okunur.",
      },
    ],
  },
  {
    heading: "Med (Uzatma) Kuralları",
    rules: [
      {
        title: "Med-di Tabiî",
        desc: "Med harfinden (ا و ي) sonra sebep yoksa 1 elif (2 hareke) miktarı uzatılır.",
      },
      {
        title: "Med-di Muttasıl",
        desc: "Med harfinden sonra aynı kelimede hemze gelirse 4-5 hareke uzatılır (vacip).",
      },
      {
        title: "Med-di Munfasıl",
        desc: "Med harfi bir kelimenin sonunda, hemze sonraki kelimenin başında ise 4-5 hareke uzatılır (caiz).",
      },
      {
        title: "Med-di Lâzım",
        desc: "Med harfinden sonra sükûn (cezm) gelirse 4 elif (8 hareke) miktarı uzatılır.",
      },
    ],
  },
  {
    heading: "Diğer Kurallar",
    rules: [
      {
        title: "Kalkale",
        letters: "ق ط ب ج د",
        desc: "Bu harfler sâkin olduğunda, mahreçlerinde hafif bir tını/sıçrama ile okunur.",
      },
      {
        title: "Gunne",
        letters: "ن م",
        desc: "Şeddeli nûn ve mîm, genizden gelen bir ses ile 1,5 elif miktarı tutularak okunur.",
      },
      {
        title: "Lafzatullah (Allah) Tefhîm/Terkîk",
        desc: "Allah lafzındaki lâm; öncesi üstün/ötre ise kalın (tefhîm), esre ise ince (terkîk) okunur.",
      },
    ],
  },
]

export function TajweedRules({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState<string | null>(groups[0].rules[0].title)

  useEffect(() => {
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [])

  return (
    <div className="fixed inset-0 z-50 mx-auto flex w-full max-w-md flex-col bg-background">
      <header className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
        <div className="leading-tight">
          <p className="font-semibold text-foreground">Tecvid Kuralları</p>
          <p className="text-xs text-muted-foreground">
            Doğru okuyuş için temel kaideler
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Kapat"
          className="flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-secondary"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="flex flex-col gap-6">
          {groups.map((group) => (
            <section key={group.heading}>
              <h3 className="mb-2 flex items-center gap-2 px-1 text-sm font-semibold text-primary">
                {group.heading}
                {group.arabic && (
                  <span className="font-arabic text-base" dir="rtl">
                    {group.arabic}
                  </span>
                )}
              </h3>
              <div className="flex flex-col gap-2">
                {group.rules.map((rule) => {
                  const isOpen = open === rule.title
                  return (
                    <div
                      key={rule.title}
                      className="overflow-hidden rounded-2xl border border-border bg-card"
                    >
                      <button
                        type="button"
                        onClick={() => setOpen(isOpen ? null : rule.title)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
                      >
                        <span className="flex items-center gap-2">
                          <span className="font-medium text-foreground">
                            {rule.title}
                          </span>
                          {rule.letters && (
                            <span
                              className="font-arabic text-base text-muted-foreground"
                              dir="rtl"
                            >
                              {rule.letters}
                            </span>
                          )}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="border-t border-border px-4 py-3 text-sm leading-relaxed text-muted-foreground">
                          {rule.desc}
                        </p>
                      )}
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
          <div className="h-4" />
        </div>
      </div>
    </div>
  )
}
