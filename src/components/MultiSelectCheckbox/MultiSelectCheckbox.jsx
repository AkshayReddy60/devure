import React from 'react'
import { Controller } from 'react-hook-form'

export default function MultiSelectCheckbox({ control, name, options, label }) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1">{label}</label>
      <Controller
        control={control}
        name={name}
        defaultValue={[]}
        render={({ field: { value = [], onChange } }) => (
          <div className="grid grid-cols-2 gap-2">
            {options.map((opt) => (
              <label key={opt} className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={value.includes(opt)}
                  onChange={(e) => {
                    if (e.target.checked) onChange([...value, opt])
                    else onChange(value.filter((v) => v !== opt))
                  }}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        )}
      />
    </div>
  )
}
