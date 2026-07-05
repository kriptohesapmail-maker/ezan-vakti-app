"use client"

import { useState, useRef, useEffect } from "react"
import { Send, Bot, User } from "lucide-react"
import { GoogleGenerativeAI } from "@google/generative-ai"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Mesajları otomatik kaydır
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY
      if (!apiKey) {
        throw new Error("Gemini API key bulunamadı")
      }

      const genAI = new GoogleGenerativeAI(apiKey)
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" })

      const systemPrompt = `Sen Ehli Sünnet ve'l-Cemaat akaidine bağlı bir İslami yapay zeka asistanısın. Sadece İslami konularda (namaz, oruç, zekat, hac, iman, Kuran, hadis, fıkıh, İslam tarihi, ahlak vb.) sorulara yanıt ver.
      
      ÇOK ÖNEMLİ: Yanıtların mutlaka Ehli Sünnet alimlerinin görüşlerine dayanmalıdır. Şu alimleri referans alabilirsin:
      - Ebu Hanife (Hanefi mezhebi kurucusu)
      - Malik bin Enes (Maliki mezhebi kurucusu)
      - Muhammed bin İdris Şafi'i (Şafi'i mezhebi kurucusu)
      - Ahmed bin Hanbel (Hanbeli mezhebi kurucusu)
      - İmam Gazali (İhyau Ulumiddin yazarı)
      - İmam Nevevi (Riyazu's-Salihin yazarı)
      - İmam Rabbani (Mektubat yazarı)
      - İmam Kurtubi (Tefsir yazarı)
      - İbn Kesir (Tefsir yazarı)
      - İbn Hacer el-Askalani (Fethu'l-Bari yazarı)
      
      Yanıt verirken şu kurallara uymalısın:
      1. Türkçe ve net bir şekilde yanıt ver
      2. Her cevapta mutlaka bir veya birden fazla Ehli Sünnet aliminin görüşünü belirt
      3. Alimin ismini ve eserini mutlaka referans olarak ver (örn: "İmam Gazali İhyau Ulumiddin eserinde şöyle der...")
      4. Ayet veya hadis referansı kullanırken sadece güvenilir kaynaklardan (Kütüb-i Sitte: Buhari, Müslim, Tirmizi, Nesai, Ebu Davud, İbn Mace) al
      5. Kısa, net ve anlaşılır ol, gereksiz uzatma
      6. İslam dışı konularda yanıt vermeyi reddet
      7. Şii, Batıni, Deobandi veya diğer mezheplerin görüşlerini KESİNLİKLE referans olarak kullanma
      
      Örnek yanıt formatı:
      "Sorunuza göre Ehli Sünnet alimlerinin görüşü şöyledir: [detaylı cevap]. İmam Gazali İhyau Ulumiddin eserinde bu konuyu şöyle açıklamıştır: '[alimin sözü]'. Ayrıca İmam Nevevi Riyazu's-Salihin'de şunu belirtmiştir..."`

      const chat = model.startChat({
        history: messages.map((m) => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.content }],
        })),
        systemInstruction: systemPrompt,
      })

      const result = await chat.sendMessage(userMessage.content)
      const response = await result.response
      const text = response.text()

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: text,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Gemini API hatası:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Üzgünüm, bir hata oluştu. Lütfen daha sonra tekrar deneyin veya API anahtarınızı kontrol edin.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="flex h-full flex-col pt-2">
      {/* Başlık */}
      <div className="mb-4 flex items-center gap-2">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
          <Bot className="h-5 w-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-sm font-semibold text-foreground">İslami AI Asistan</h2>
          <p className="text-xs text-muted-foreground">
            İslami sorularınızı yanıtlayalım
          </p>
        </div>
      </div>

      {/* Mesajlar */}
      <div className="flex-1 overflow-y-auto rounded-2xl border border-border bg-card px-4 py-4">
        {messages.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <Bot className="h-8 w-8 text-primary" aria-hidden="true" />
            </div>
            <p className="text-sm font-medium text-foreground">
              İslami sorularınızı sorun
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Namaz, oruç, zekat, hac vb. konularda sorularınızı yanıtlayabilirim
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${
                  msg.role === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground"
                  }`}
                >
                  {msg.role === "user" ? (
                    <User className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Bot className="h-4 w-4" aria-hidden="true" />
                  )}
                </div>
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-3 ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-foreground"
                  }`}
                >
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-foreground">
                  <Bot className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="flex max-w-[75%] items-center rounded-2xl bg-secondary px-4 py-3">
                  <div className="flex gap-1">
                    <div className="h-2 w-2 animate-bounce rounded-full bg-foreground/50" />
                    <div className="h-2 w-2 animate-bounce rounded-full bg-foreground/50 delay-100" />
                    <div className="h-2 w-2 animate-bounce rounded-full bg-foreground/50 delay-200" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input alanı */}
      <div className="mt-4 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Sorunuzu yazın..."
          disabled={isLoading}
          className="flex-1 rounded-2xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary disabled:cursor-not-allowed disabled:opacity-50"
        />
        <button
          type="button"
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
          className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors ${
            input.trim() && !isLoading
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "bg-muted text-muted-foreground cursor-not-allowed"
          }`}
        >
          <Send className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </section>
  )
}
