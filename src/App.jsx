import React, { useCallback } from 'react'
import SearchBar from './components/SearchBar.jsx'
import WeatherCard from './components/WeatherCard.jsx'
import HistoryList from './components/HistoryList.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import { WeatherProvider, useWeather } from './context/WeatherContext.jsx'
import { fetchCurrentWeatherByCity } from './services/weatherApi.js'

function AppInner() {
  const { state, dispatch } = useWeather()

  const runSearch = useCallback(async (city) => {
    if (!city) return
    dispatch({ type: 'SEARCH_START' })
    try {
      const data = await fetchCurrentWeatherByCity(city)
      dispatch({ type: 'SEARCH_SUCCESS', payload: data })
      dispatch({ type: 'PUSH_HISTORY', payload: { name: data.name } })
    } catch (e) {
      dispatch({ type: 'SEARCH_ERROR', payload: e.message || 'Unknown error' })
    }
  }, [dispatch])

  return (
    <div className="container">
      <header className="header">
        <div className="brand">
          <span>🧭</span>
          <span>Weather-Based Outfit Recommender</span>
        </div>
        <ThemeToggle />
      </header>

      <div className="card" style={{ marginBottom: 16 }}>
        <SearchBar onSearch={runSearch} />
        {!navigator.onLine && (
          <div className="helper" style={{ marginTop: 8 }}>
            You appear to be offline. Mocked weather will be used unless a key is set.
          </div>
        )}
        {state.error && <div className="error">Error: {state.error}</div>}
      </div>

      <div className="grid">
        <WeatherCard weather={state.current} loading={state.loading} error={state.error} />
        <HistoryList items={state.history} onSelect={runSearch} />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <WeatherProvider>
      <AppInner />
    </WeatherProvider>
  )
}
