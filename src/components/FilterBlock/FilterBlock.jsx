import React from 'react'

export default function FilterBlock({ categories, onChange, filters, reset }) {
  return (
    <aside className="p-4 border rounded-lg bg-white">
      <h4 className="font-semibold mb-2">Filters</h4>

      {/* Category filter */}
      <div className="mb-3">
        <label className="block text-sm mb-1">Category</label>
        <div className="grid grid-cols-2 gap-2">
          {categories.map((cat) => (
            <label key={cat} className="text-sm flex items-center gap-2">
              <input
                type="checkbox"
                checked={filters.categories.includes(cat)}
                onChange={(e) =>
                  onChange('category', cat, e.target.checked)
                }
              />
              <span>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Location filter */}
      <div className="mb-3">
        <label className="block text-sm mb-1">Location</label>
        <input
          value={filters.location}
          onChange={(e) => onChange('location', e.target.value)}
          placeholder="City"
          className="w-full border rounded px-2 py-1 text-sm"
        />
      </div>

      {/* Price filter */}
      <div className="mb-3">
        <label className="block text-sm mb-1">Price Range</label>
        <select
          value={filters.price}
          onChange={(e) => onChange('price', e.target.value)}
          className="w-full border rounded px-2 py-1 text-sm"
        >
          <option value="">Any</option>
          <option>₹5k-10k</option>
          <option>₹10k-20k</option>
          <option>₹20k-50k</option>
          <option>₹50k-1L</option>
        </select>
      </div>

      <div className="flex gap-2">
        <button onClick={reset} className="px-3 py-1 border rounded">
          Reset
        </button>
      </div>
    </aside>
  )
}
