import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react'

const initialState = {
  theme: (typeof window !== 'undefined' && localStorage.getItem('theme')) || 'dark',
  history: [],
  current: null,
  loading: false,
  error: null,
}

const WeatherContext = createContext(null)

function reducer(state, action) {
  switch(action.type) {
    case 'SET_THEME':
      return { ...state, theme: action.payload }
    case 'SEARCH_START':
      return { ...state, loading: true, error: null }
    case 'SEARCH_SUCCESS':
      return { ...state, loading: false, current: action.payload }
    case 'SEARCH_ERROR':
      return { ...state, loading: false, error: action.payload }
    case 'PUSH_HISTORY': {
      const next = [action.payload, ...state.history.filter(h => h.name.toLowerCase() !== action.payload.name.toLowerCase())].slice(0,5)
      return { ...state, history: next }
    }
    default:
      return state
  }
}

export function WeatherProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme)
    localStorage.setItem('theme', state.theme)
  }, [state.theme])

  const value = useMemo(() => ({ state, dispatch }), [state])

  return <WeatherContext.Provider value={value}>{children}</WeatherContext.Provider>
}

export function useWeather() {
  const ctx = useContext(WeatherContext)
  if (!ctx) throw new Error('useWeather must be used within WeatherProvider')
  return ctx
}
