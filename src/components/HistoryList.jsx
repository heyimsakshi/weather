import React from 'react'

export default function HistoryList({ items, onSelect }) {
  if (!items?.length) return (
    <div className="card">
      <div style={{ fontWeight: 700, marginBottom: 8 }}>Recent Searches</div>
      <div className="helper">No history yet. Your last 5 searches will appear here.</div>
    </div>
  )

  return (
    <div className="card fade-in">
      <div style={{ fontWeight: 700, marginBottom: 8 }}>Recent Searches</div>
      <div className="history">
        {items.map((h, idx) => (
          <button key={idx} onClick={() => onSelect(h.name)}>{h.name}</button>
        ))}
      </div>
    </div>
  )
}
