const BASE = 'https://api.openweathermap.org'
const API_KEY = process.env.VITE_OWM_API_KEY

const sleep = (ms) => new Promise(res => setTimeout(res, ms))

// Simple exponential backoff retry
async function withRetry(fn, { retries = 2, baseDelay = 400 } = {}) {
  let lastErr
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn()
    } catch (e) {
      lastErr = e
      if (i < retries) await sleep(baseDelay * Math.pow(2, i))
    }
  }
  throw lastErr
}

export async function geocodeCity(query) {
  if (!API_KEY) return [] // no suggestions without key
  const url = `${BASE}/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=5&appid=${API_KEY}`
  const res = await withRetry(() => fetch(url))
  if (!res.ok) throw new Error('Failed to fetch city suggestions')
  return res.json()
}

export async function fetchCurrentWeatherByCity(city) {
  if (!API_KEY) {
    // Mocked response if no API key is provided
    await sleep(300)
    return {
      name: city,
      sys: { country: 'XX' },
      weather: [{ main: 'Clouds', description: 'scattered clouds' }],
      main: { temp: 293.15, humidity: 56 },
      wind: { speed: 4.1 }
    }
  }
  const url = `${BASE}/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}`
  const res = await withRetry(() => fetch(url))
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.message || 'City not found or API error')
  }
  return res.json()
}
