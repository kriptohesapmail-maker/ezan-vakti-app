// Tanzil/alquran.cloud "quran-tajweed" köşeli parantez kodlamasını ayrıştırır.
// Format: [KOD[içerik]  örn. [h:1[ٱ]  ·  [g[نّ]  ·  [f:14679[ن ش]

export type TajweedCategory =
  | "madd"
  | "ghunnah"
  | "ikhafa"
  | "idgham"
  | "iqlab"
  | "qalqalah"
  | "silent"

export type TajweedSegment = {
  text: string
  category: TajweedCategory | null
}

// Kod ilk harfi -> kural kategorisi
const codeToCategory: Record<string, TajweedCategory> = {
  // Med (uzatma)
  n: "madd", // tabiî
  p: "madd", // câiz
  m: "madd", // lâzım
  o: "madd", // vâcip muttasıl
  // Gunne
  g: "ghunnah",
  // İhfâ
  f: "ikhafa",
  c: "ikhafa", // ihfâ-i şefevî
  // İdgâm
  u: "idgham",
  a: "idgham",
  i: "idgham",
  // İklâb
  w: "iqlab",
  // Kalkale
  q: "qalqalah",
  // Okunmayan / özel harfler
  h: "silent", // hemze-i vasl
  s: "silent", // okunmayan
  l: "silent", // lâm-ı şemsiyye
}

export type TajweedMeta = {
  category: TajweedCategory
  label: string
  color: string
}

// Renk efsanesi (her kategori farklı renk)
export const tajweedLegend: TajweedMeta[] = [
  { category: "madd", label: "Med (uzatma)", color: "#d23b2e" },
  { category: "ghunnah", label: "Gunne", color: "#159a8c" },
  { category: "ikhafa", label: "İhfâ", color: "#e0851e" },
  { category: "idgham", label: "İdgâm", color: "#2e6fd6" },
  { category: "iqlab", label: "İklâb", color: "#bd3b82" },
  { category: "qalqalah", label: "Kalkale", color: "#a86a00" },
  { category: "silent", label: "Hamze-i Vasl / Lâm-ı Şemsiyye / Okunmayan", color: "#9aa0a6" },
]

export const tajweedColor: Record<TajweedCategory, string> = tajweedLegend.reduce(
  (acc, m) => {
    acc[m.category] = m.color
    return acc
  },
  {} as Record<TajweedCategory, string>,
)

export function parseTajweed(raw: string): TajweedSegment[] {
  if (!raw) return []
  const out: TajweedSegment[] = []
  let i = 0
  const len = raw.length

  while (i < len) {
    if (raw[i] === "[") {
      const codeStart = i + 1
      const codeEnd = raw.indexOf("[", codeStart)
      if (codeEnd === -1) {
        out.push({ text: raw.slice(i), category: null })
        break
      }
      const code = raw.slice(codeStart, codeEnd)
      const contentStart = codeEnd + 1
      const contentEnd = raw.indexOf("]", contentStart)
      if (contentEnd === -1) {
        out.push({ text: raw.slice(contentStart), category: null })
        break
      }
      const content = raw.slice(contentStart, contentEnd)
      const firstLetter = code.split(":")[0].trim().charAt(0).toLowerCase()
      out.push({ text: content, category: codeToCategory[firstLetter] ?? "silent" })
      i = contentEnd + 1
    } else {
      const next = raw.indexOf("[", i)
      const end = next === -1 ? len : next
      out.push({ text: raw.slice(i, end), category: null })
      i = end
    }
  }

  return out
}

// Latin rakamı -> Arapça-Hindî rakam (٠١٢٣...)
const arabicDigits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"]
export function toArabicNumber(n: number): string {
  return String(n)
    .split("")
    .map((d) => (/\d/.test(d) ? arabicDigits[Number(d)] : d))
    .join("")
}
