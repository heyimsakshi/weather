import React from 'react'
import { kToC, outfitAdvice } from '../utils/outfit'

export default function WeatherCard({ weather, loading, error }) {
  if (loading) return <div className="card">Loading current weather…</div>
  if (error) return <div className="card error">Error: {String(error)}</div>
  if (!weather) return <div className="card">Search a city to see the weather.</div>

  const tempC = kToC(weather?.main?.temp ?? 0)
  const main = weather?.weather?.[0]?.main || '—'
  const desc = weather?.weather?.[0]?.description || '—'
  const wind = weather?.wind?.speed ?? '—'
  const hum = weather?.main?.humidity ?? '—'
  const city = [weather?.name, weather?.sys?.country].filter(Boolean).join(', ')
  const tips = outfitAdvice(tempC, main)

  return (
    <div className="card fade-in">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div style={{ fontSize: 20, fontWeight: 700 }}>{city}</div>
        <div className="badge">{main}</div>
      </div>
      <div style={{ fontSize: 48, fontWeight: 800, marginTop: 6 }}>{tempC}°C</div>
      <div style={{ color: 'var(--muted)', marginBottom: 12 }}>{desc}</div>

      <div className="kv" style={{ marginBottom: 12 }}>
        <div>Wind</div><div>{wind} m/s</div>
        <div>Humidity</div><div>{hum}%</div>
      </div>

      <div style={{ marginTop: 8 }}>
        <div style={{ fontWeight: 700, marginBottom: 6 }}>Outfit Recommendation</div>
        <div className="history">
          {tips.map((t, i) => <span className="badge" key={i}>{t}</span>)}
        </div>
      </div>
    </div>
  )
}
