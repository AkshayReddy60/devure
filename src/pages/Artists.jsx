import React, { useMemo, useState } from 'react'
import { artists as allArtists } from '../lib/mock-data'
import ArtistCard from '../components/ArtistCard/ArtistCard'
import FilterBlock from '../components/FilterBlock/FilterBlock'

export default function Artists() {
  const categories = [...new Set(allArtists.flatMap((a) => a.category))]
  const [filters, setFilters] = useState({
    categories: [],
    location: '',
    price: '',
  })
  const [askMessage, setAskMessage] = useState(null)

  const onFilterChange = (type, payload, checked) => {
    if (type === 'category') {
      setFilters((prev) => ({
        ...prev,
        categories: checked
          ? [...prev.categories, payload]
          : prev.categories.filter((c) => c !== payload),
      }))
    } else if (type === 'location') {
      setFilters((prev) => ({ ...prev, location: payload }))
    } else if (type === 'price') {
      setFilters((prev) => ({ ...prev, price: payload }))
    }
  }

  const reset = () =>
    setFilters({
      categories: [],
      location: '',
      price: '',
    })

  const filtered = useMemo(() => {
    return allArtists.filter((a) => {
      const catPass = filters.categories.length
        ? filters.categories.some((c) => a.category.includes(c))
        : true
      const locPass = filters.location
        ? a.location.toLowerCase().includes(filters.location.toLowerCase())
        : true
      const pricePass = filters.price ? a.feeRange === filters.price : true
      return catPass && locPass && pricePass
    })
  }, [filters])

  const handleAsk = (artist) => {
    setAskMessage(`Request sent to ${artist.name} (simulated)`)
    setTimeout(() => setAskMessage(null), 3000)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="md:col-span-1">
        <FilterBlock
          categories={categories}
          onChange={onFilterChange}
          filters={filters}
          reset={reset}
        />
      </div>
      <div className="md:col-span-3">
        {askMessage && (
          <div className="mb-3 p-3 bg-green-100 text-green-800 rounded">
            {askMessage}
          </div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((a) => (
            <ArtistCard key={a.id} artist={a} onAsk={handleAsk} />
          ))}
        </div>
      </div>
    </div>
  )
}
