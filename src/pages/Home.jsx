import React from 'react'
import { artists } from '../lib/mock-data'

export default function Home({ onExplore }) {
  const categories = [...new Set(artists.flatMap((a) => a.category))]

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="bg-white rounded-lg p-8 shadow">
        <h1 className="text-3xl font-bold">Artistly</h1>
        <p className="mt-2 text-gray-700">
          Find and book performing artists for your events. Browse categories,
          shortlist artists and request quotes.
        </p>
        <div className="mt-4 flex gap-3">
          <button
            onClick={onExplore}
            className="bg-indigo-600 text-white px-4 py-2 rounded"
          >
            Explore Artists
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <div key={cat} className="border rounded-lg p-4 bg-white">
            <h3 className="font-semibold">{cat}</h3>
            <p className="text-sm text-gray-600">Popular {cat} performers</p>
          </div>
        ))}
      </section>
    </div>
  )
}
