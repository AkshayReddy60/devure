import React from 'react'

export default function Header({ onNavigate }) {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <button
          onClick={() => onNavigate('home')}
          className="text-xl font-bold"
        >
          Artistly
        </button>
        <nav className="space-x-4">
          <button onClick={() => onNavigate('artists')} className="text-sm">Artists</button>
          <button onClick={() => onNavigate('onboard')} className="text-sm">Onboard Artist</button>
          <button onClick={() => onNavigate('dashboard')} className="text-sm">Manager Dashboard</button>
        </nav>
      </div>
    </header>
  )
}
