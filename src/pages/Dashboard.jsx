import React, { useEffect, useState } from 'react'

export default function Dashboard() {
  const [subs, setSubs] = useState([])

  useEffect(() => {
    const s = JSON.parse(localStorage.getItem('submissions') || '[]')
    setSubs(s)
  }, [])

  const remove = (id) => {
    const next = subs.filter((s) => s.id !== id)
    setSubs(next)
    localStorage.setItem('submissions', JSON.stringify(next))
  }

  return (
    <div className="bg-white rounded-lg p-4 shadow">
      <h2 className="text-xl font-semibold mb-4">Manager Dashboard — Submissions</h2>
      <div className="overflow-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="p-2">Name</th>
              <th>Category</th>
              <th>City</th>
              <th>Fee</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {subs.length === 0 && (
              <tr>
                <td colSpan={5} className="p-4 text-sm text-gray-600">
                  No submissions yet.
                </td>
              </tr>
            )}
            {subs.map((s) => (
              <tr key={s.id} className="border-b">
                <td className="p-2">{s.name}</td>
                <td className="p-2">
                  {Array.isArray(s.category) ? s.category.join(', ') : s.category}
                </td>
                <td className="p-2">{s.location}</td>
                <td className="p-2">{s.feeRange}</td>
                <td className="p-2">
                  <button onClick={() => remove(s.id)} className="text-sm text-red-600">
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
