"use client"

import { useState } from "react"
import { BookText, MessageSquareQuote, HandHeart, Quote } from "lucide-react"
import {
  ayetler,
  hadisler,
  dualar,
  sozler,
  pickDaily,
  type ContentItem,
} from "@/lib/daily-content"

type Section = "ayet" | "hadis" | "dua" | "soz"

const sections: {
  key: Section
  label: string
  icon: typeof BookText
  items: ContentItem[]
  heading: string
}[] = [
  {
    key: "ayet",
    label: "Ayet",
    icon: BookText,
    items: ayetler,
    heading: "Günün Âyet-i Kerîmesi",
  },
  {
    key: "hadis",
    label: "Hadis",
    icon: MessageSquareQuote,
    items: hadisler,
    heading: "Günün Hadîs-i Şerîfi",
  },
  {
    key: "dua",
    label: "Dua",
    icon: HandHeart,
    items: dualar,
    heading: "Günün Duâsı",
  },
  {
    key: "soz",
    label: "Özlü Söz",
    icon: Quote,
    items: sozler,
    heading: "Günün Özlü Sözü",
  },
]

export function DailyContent() {
  const [active, setActive] = useState<Section>("ayet")
  const current = sections.find((s) => s.key === active)!
  const item = pickDaily(current.items)

  return (
    <section aria-label="Günün içeriği" className="flex flex-col gap-3">
      <h2 className="px-1 text-sm font-semibold text-foreground">Günün İçeriği</h2>

      {/* Sekmeler */}
      <div className="flex items-center gap-1 rounded-2xl bg-secondary p-1">
        {sections.map(({ key, label, icon: Icon }) => {
          const isActive = key === active
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActive(key)}
              aria-current={isActive ? "true" : undefined}
              className={`flex flex-1 flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-medium transition-colors ${
                isActive
                  ? "bg-card text-primary shadow-sm"
                  : "text-muted-foreground"
              }`}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {label}
            </button>
          )
        })}
      </div>

      {/* İçerik kartı */}
      <article className="rounded-2xl border border-border bg-card px-5 py-5">
        <p className="text-xs font-medium uppercase tracking-wide text-primary">
          {current.heading}
        </p>

        {item.arabic && (
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic mt-4 text-right text-2xl leading-loose text-foreground"
          >
            {item.arabic}
          </p>
        )}

        <p className="mt-4 leading-relaxed text-foreground text-pretty">
          {item.text}
        </p>

        <p className="mt-4 border-t border-border pt-3 text-sm font-medium text-muted-foreground">
          {item.source}
        </p>
      </article>
    </section>
  )
}
