import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import MultiSelectCheckbox from '../components/MultiSelectCheckbox/MultiSelectCheckbox'

const schema = yup.object({
  name: yup.string().required('Name is required'),
  bio: yup.string().min(10, 'Write at least 10 chars').required('Bio required'),
  category: yup.array().min(1, 'Select category'),
  languages: yup.array().min(1, 'Select at least one language'),
  feeRange: yup.string().required('Select fee range'),
  location: yup.string().required('Location required'),
})

export default function Onboard() {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: yupResolver(schema) })
  const [preview, setPreview] = useState(null)

  const onSubmit = (data) => {
    const submissions = JSON.parse(localStorage.getItem('submissions') || '[]')
    submissions.unshift({ ...data, id: 's' + Date.now() })
    localStorage.setItem('submissions', JSON.stringify(submissions))
    alert('Submitted (mock). Check Dashboard.')
    reset()
    setPreview(null)
  }

  const onFile = (e) => {
    const f = e.target.files?.[0]
    if (!f) return
    const url = URL.createObjectURL(f)
    setPreview(url)
  }

  return (
    <div className="max-w-3xl bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-semibold mb-4">Artist Onboarding</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm">Name</label>
          <input {...register('name')} className="w-full border px-2 py-1 rounded" />
          <p className="text-red-600 text-sm">{errors.name?.message}</p>
        </div>

        <div>
          <label className="block text-sm">Bio</label>
          <textarea {...register('bio')} className="w-full border px-2 py-1 rounded" rows={4}></textarea>
          <p className="text-red-600 text-sm">{errors.bio?.message}</p>
        </div>

        <MultiSelectCheckbox
          control={control}
          name="category"
          options={['Singer', 'Dancer', 'Speaker', 'DJ']}
          label="Category"
        />
        <p className="text-red-600 text-sm">{errors.category?.message}</p>

        <MultiSelectCheckbox
          control={control}
          name="languages"
          options={['Hindi', 'English', 'Tamil', 'Telugu']}
          label="Languages Spoken"
        />
        <p className="text-red-600 text-sm">{errors.languages?.message}</p>

        <div>
          <label className="block text-sm">Fee Range</label>
          <select {...register('feeRange')} className="w-full border px-2 py-1 rounded">
            <option value="">Select</option>
            <option>₹5k-10k</option>
            <option>₹10k-20k</option>
            <option>₹20k-50k</option>
            <option>₹50k-1L</option>
          </select>
          <p className="text-red-600 text-sm">{errors.feeRange?.message}</p>
        </div>

        <div>
          <label className="block text-sm">Location</label>
          <input {...register('location')} className="w-full border px-2 py-1 rounded" />
          <p className="text-red-600 text-sm">{errors.location?.message}</p>
        </div>

        <div>
          <label className="block text-sm">Profile Image (optional)</label>
          <input type="file" accept="image/*" onChange={onFile} className="text-sm" />
          {preview && <img src={preview} alt="preview" className="w-32 h-32 object-cover mt-2 rounded" />}
        </div>

        <div className="flex gap-2">
          <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">
            Submit
          </button>
          <button
            type="button"
            onClick={() => {
              reset()
              setPreview(null)
            }}
            className="px-4 py-2 border rounded"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  )
}
