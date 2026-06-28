"use client"

import useSWR from "swr"

interface WeatherData {
  temp: number
  condition: string
  icon: string
  humidity: number
  wind: number
}

// Türkiye Meteoroloji veya OpenWeatherMap API kullanılabilir
// Şimdilik mock data ile çalışıyor
const MOCK_WEATHER: Record<string, WeatherData> = {
  "istanbul": { temp: 22, condition: "Açık", icon: "☀️", humidity: 45, wind: 12 },
  "ankara": { temp: 18, condition: "Bulutlu", icon: "☁️", humidity: 50, wind: 15 },
  "izmir": { temp: 24, condition: "Güneşli", icon: "☀️", humidity: 40, wind: 10 },
  "kastamonu": { temp: 16, condition: "Parçalı Bulutlu", icon: "⛅", humidity: 55, wind: 8 },
}

async function jsonFetcher(url: string): Promise<any> {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
  return res.json()
}

export function useWeather(city: string, district?: string) {
  const cityLower = city.toLowerCase()
  const districtLower = district?.toLowerCase()
  
  // Gerçek API entegrasyonu için:
  // const url = `https://api.openweathermap.org/data/2.5/weather?q=${city},${district || ''},TR&appid=${API_KEY}&units=metric&lang=tr`
  
  const { data, error, isLoading } = useSWR<WeatherData>(
    ["weather", city, district],
    async () => {
      // Mock data - gerçek API entegrasyonu için yukarıdaki URL'i kullanın
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Önce district ile ara, sonra city ile
      if (districtLower && MOCK_WEATHER[districtLower]) {
        return MOCK_WEATHER[districtLower]
      }
      if (MOCK_WEATHER[cityLower]) {
        return MOCK_WEATHER[cityLower]
      }
      
      // Varsayılan hava durumu
      return { temp: 20, condition: "Açık", icon: "☀️", humidity: 50, wind: 10 }
    },
    { revalidateOnFocus: false, dedupingInterval: 30 * 60 * 1000 }
  )

  return { weather: data ?? null, error, isLoading }
}
