import React from 'react'

export default function ArtistCard({ artist, onAsk }) {
  return (
    <div className="border rounded-lg p-4 flex flex-col gap-3 shadow-sm bg-white">
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 bg-gray-100 rounded overflow-hidden flex-shrink-0">
          <img
            src={artist.image}
            alt={artist.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h3 className="font-semibold">{artist.name}</h3>
          <p className="text-sm text-gray-600">
            {artist.category.join(', ')} • {artist.location}
          </p>
          <p className="text-sm text-gray-800 mt-1">{artist.feeRange}</p>
        </div>
      </div>
      <div className="mt-auto">
        <button
          onClick={() => onAsk(artist)}
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
        >
          Ask for Quote
        </button>
      </div>
    </div>
  )
}
