import { useEffect } from "react"
import { ayetler, hadisler, dualar, sozler, type ContentItem } from "@/lib/daily-content"

export function useServiceWorker() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) => {
          console.log("Service Worker registered:", registration)
        })
        .catch((error) => {
          console.error("Service Worker registration failed:", error)
        })
    }
  }, [])
}

export async function requestNotificationPermission() {
  if (!("Notification" in window)) {
    console.log("Bu tarayıcı bildirimleri desteklemiyor")
    return false
  }

  if (Notification.permission === "granted") {
    return true
  }

  if (Notification.permission !== "denied") {
    const permission = await Notification.requestPermission()
    return permission === "granted"
  }

  return false
}

// Her vakit için farklı içerik seçme
function getPrayerContent(prayerName: string): ContentItem {
  const allContent = [...ayetler, ...hadisler, ...dualar, ...sozler]
  const index = allContent.length > 0 ? Math.floor(Math.random() * allContent.length) : 0
  return allContent[index]
}

export function schedulePrayerNotification(
  prayerName: string,
  time: string,
  preMinutes?: number
) {
  if (!("serviceWorker" in navigator) || !("Notification" in window)) {
    return
  }

  const content = getPrayerContent(prayerName)
  const [hours, minutes] = time.split(":").map(Number)
  const now = new Date()

  // Ana vakit bildirimi
  const prayerTime = new Date()
  prayerTime.setHours(hours, minutes, 0, 0)
  const timeUntilPrayer = prayerTime.getTime() - now.getTime()

  if (timeUntilPrayer > 0) {
    setTimeout(() => {
      if (Notification.permission === "granted") {
        const notification = new Notification(`${prayerName} Vakti`, {
          body: content.text,
          icon: "/icon-192x192.png",
          badge: "/icon-192x192.png",
          tag: prayerName,
          requireInteraction: true
        })

        notification.onclick = () => {
          notification.close()
          window.focus()
        }
      }
    }, timeUntilPrayer)
  }

  // Önceden hatırlat bildirimi
  if (preMinutes && preMinutes > 0) {
    const preTime = new Date(prayerTime.getTime() - preMinutes * 60 * 1000)
    const timeUntilPre = preTime.getTime() - now.getTime()

    if (timeUntilPre > 0) {
      setTimeout(() => {
        if (Notification.permission === "granted") {
          const preContent = getPrayerContent(prayerName)
          const notification = new Notification(`${prayerName} Vaktine ${preMinutes} Dakika Kaldı`, {
            body: preContent.text,
            icon: "/icon-192x192.png",
            badge: "/icon-192x192.png",
            tag: `${prayerName}-pre`,
            requireInteraction: true
          })

          notification.onclick = () => {
            notification.close()
            window.focus()
          }
        }
      }, timeUntilPre)
    }
  }
}
