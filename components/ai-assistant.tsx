"use client"

import { useState, useRef, useEffect } from "react"
import { Send, Bot, User, Sparkles, Lock } from "lucide-react"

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
  const [questionsRemaining, setQuestionsRemaining] = useState(3)
  const [showLimitWarning, setShowLimitWarning] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Günlük soru limiti kontrolü
  useEffect(() => {
    const today = new Date().toDateString()
    const storedDate = localStorage.getItem("aiQuestionsDate")
    const storedCount = localStorage.getItem("aiQuestionsCount")

    if (storedDate !== today) {
      // Yeni gün, limiti sıfırla
      localStorage.setItem("aiQuestionsDate", today)
      localStorage.setItem("aiQuestionsCount", "3")
      setQuestionsRemaining(3)
    } else if (storedCount) {
      setQuestionsRemaining(parseInt(storedCount, 10))
    }
  }, [])

  // Mesajları otomatik kaydır
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const canAsk = questionsRemaining > 0

  const handleSend = async () => {
    if (!input.trim() || !canAsk || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    // Soru limitini güncelle
    const newCount = questionsRemaining - 1
    setQuestionsRemaining(newCount)
    localStorage.setItem("aiQuestionsCount", newCount.toString())

    // Mock AI response (gerçek API entegrasyonu için placeholder)
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getMockResponse(userMessage.content),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setIsLoading(false)
    }, 1500)
  }

  const getMockResponse = (question: string): string => {
    const responses = [
      "İslamiyet'te namazın beş vakit kılınması farzdır. Bu vakitler Sabah, Öğle, İkindi, Akşam ve Yatsı namazlarıdır.",
      "Oruç, Ramazan ayında imsaktan güneş batışına kadar yemek, içmek ve cinsel ilişkiden uzak durmak demektir.",
      "Zekat, zengin olan Müslümanların malının belirli bir kısmını yılda bir kez ihtiyaç sahiplerine vermeleridir.",
      "Hac, İslam'ın beş şartından biridir ve maddi gücü olan Müslümanların hayatlarında bir kez Kabe'ye gitmeleri farzdır.",
      "Kuran-ı Kerim, Allah tarafından Hz. Muhammed'e vahiy yoluyla gönderilen kutsal kitaptır.",
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  return (
    <section className="flex h-full flex-col pt-2">
      {/* Başlık ve limit bilgisi */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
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
        <div className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
          canAsk ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
        }`}>
          {canAsk ? (
            <>
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {questionsRemaining} soru kaldı
            </>
          ) : (
            <>
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Limit doldu
            </>
          )}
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
          placeholder={canAsk ? "Sorunuzu yazın..." : "Günlük limit doldu"}
          disabled={!canAsk || isLoading}
          className={`flex-1 rounded-2xl border px-4 py-3 text-sm outline-none transition-colors ${
            !canAsk
              ? "border-border bg-muted text-muted-foreground cursor-not-allowed"
              : "border-border bg-card text-foreground focus:border-primary"
          }`}
        />
        <button
          type="button"
          onClick={handleSend}
          disabled={!canAsk || isLoading || !input.trim()}
          className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-colors ${
            canAsk && input.trim() && !isLoading
              ? "bg-primary text-primary-foreground hover:bg-primary/90"
              : "bg-muted text-muted-foreground cursor-not-allowed"
          }`}
        >
          <Send className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Limit uyarısı */}
      {!canAsk && (
        <div className="mt-3 rounded-2xl border border-border bg-card px-4 py-3">
          <div className="flex items-start gap-3">
            <Lock className="mt-0.5 h-5 w-5 text-muted-foreground" aria-hidden="true" />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">
                Günlük soru limiti doldu
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Ücretsiz olarak günlük 3 soru hakkınız var. Daha fazla soru sormak
                için premium abonelik alabilirsiniz.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
