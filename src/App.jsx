import React, { useState } from 'react'
import Home from './pages/Home'
import Artists from './pages/Artists'
import Onboard from './pages/Onboard'
import Dashboard from './pages/Dashboard'
import Header from './components/Header/Header'

export default function App() {
  const [route, setRoute] = useState('home')

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Header onNavigate={setRoute} />
      <main className="max-w-6xl mx-auto p-4">
        {route === 'home' && <Home onExplore={() => setRoute('artists')} />}
        {route === 'artists' && <Artists />}
        {route === 'onboard' && <Onboard />}
        {route === 'dashboard' && <Dashboard />}
      </main>
    </div>
  )
}
