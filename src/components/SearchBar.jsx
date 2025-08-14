import React, { useEffect, useRef, useState } from 'react'
import { geocodeCity } from '../services/weatherApi'

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [open, setOpen] = useState(false)
  const timer = useRef(null)

  useEffect(() => {
    if (!query || query.length < 2) {
      setSuggestions([]); setOpen(false); return
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(async () => {
      try {
        const res = await geocodeCity(query)
        setSuggestions(res || [])
        setOpen(true)
      } catch {
        setSuggestions([])
        setOpen(false)
      }
    }, 300)
    return () => clearTimeout(timer.current)
  }, [query])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
      setOpen(false)
    }
  }

  return (
    <div style={{ position: 'relative' }}>
      <form className="input-wrap" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search city (e.g., London)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => suggestions.length && setOpen(true)}
        />
        <button type="submit" aria-label="Search weather">Search</button>
      </form>
      {open && suggestions.length > 0 && (
        <div className="suggestion-list fade-in" role="listbox">
          {suggestions.map((s, idx) => (
            <div
              key={idx}
              className="suggestion-item"
              role="option"
              onClick={() => {
                const name = [s.name, s.state, s.country].filter(Boolean).join(', ')
                setQuery(name)
                onSearch(name)
                setOpen(false)
              }}
            >
              {s.name}{s.state ? `, ${s.state}` : ''}{s.country ? `, ${s.country}` : ''}
            </div>
          ))}
        </div>
      )}
      <div className="helper">Tip: enable VITE_OWM_API_KEY for auto-suggest.</div>
    </div>
  )
}
