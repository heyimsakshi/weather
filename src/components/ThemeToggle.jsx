import React from 'react'
import { useWeather } from '../context/WeatherContext'

export default function ThemeToggle() {
  const { state, dispatch } = useWeather()
  const next = state.theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      onClick={() => dispatch({ type: 'SET_THEME', payload: next })}
      aria-label="Toggle theme"
      title="Toggle theme"
      style={{ background: 'transparent', borderColor: 'rgba(255,255,255,0.2)' }}
    >
      {state.theme === 'dark' ? '🌙 Dark' : '🌞 Light'}
    </button>
  )
}
